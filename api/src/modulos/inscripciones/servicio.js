import { sequelize } from '../../modelos/index.js';
import { estadosCurso, maximoIntentos, tiposLeccion } from '../../constants/enums.js';
import { AppError } from '../../utils/AppError.js';
import { buscarEstado, calcularProgreso, estadosLeccion, resumirProgreso } from './calculoProgreso.js';
import * as repositorio from './repositorio.js';

function errorYaInscrito() {
  return AppError.conflict('YA_INSCRITO', 'Ya estás inscrito en este curso');
}

export async function calcularProgresoDeInscripcion(inscripcion, transaccion = null) {
  const [lecciones, progresos] = await Promise.all([
    repositorio.listarLeccionesDelCurso(inscripcion.cursoId, transaccion),
    repositorio.listarProgresos(inscripcion.id, transaccion),
  ]);
  return calcularProgreso(lecciones, progresos);
}

export function verificarDesbloqueo(progreso, leccion) {
  const item = buscarEstado(progreso, leccion.id);
  if (!item || item.estado === estadosLeccion.bloqueada) {
    throw AppError.forbidden('LECCION_BLOQUEADA', 'Completa la lección anterior para desbloquear esta', {
      cursoId: leccion.cursoId,
    });
  }
  return item;
}

export async function cerrarProgreso(inscripcion, transaccion) {
  const progreso = await calcularProgresoDeInscripcion(inscripcion, transaccion);
  await repositorio.guardarCompletado(inscripcion, progreso.completado, transaccion);
  return resumirProgreso(progreso);
}

async function crearInscripcion(estudianteId, cursoId) {
  try {
    return await repositorio.crearInscripcion(estudianteId, cursoId);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') throw errorYaInscrito();
    throw error;
  }
}

export async function inscribirse(estudianteId, cursoId) {
  const curso = await repositorio.buscarCurso(cursoId);
  if (!curso || curso.estado !== estadosCurso.publicado) {
    throw AppError.notFound('CURSO_NO_ENCONTRADO', 'El curso no existe o no está publicado');
  }
  if (await repositorio.buscarInscripcion(estudianteId, cursoId)) throw errorYaInscrito();
  const inscripcion = await crearInscripcion(estudianteId, cursoId);
  return {
    id: inscripcion.id,
    cursoId: inscripcion.cursoId,
    estudianteId: inscripcion.estudianteId,
    fechaInscripcion: inscripcion.fechaInscripcion,
    completado: inscripcion.completado,
  };
}

function formatearInscripcion(inscripcion) {
  const { curso } = inscripcion;
  const progreso = calcularProgreso(curso.lecciones, inscripcion.progresos);
  return {
    inscripcionId: inscripcion.id,
    fechaInscripcion: inscripcion.fechaInscripcion,
    completado: progreso.completado,
    curso: {
      id: curso.id,
      titulo: curso.titulo,
      categoria: curso.categoria,
      portadaUrl: curso.portadaUrl,
      estado: curso.estado,
      instructor: { id: curso.instructor.id, nombre: curso.instructor.nombre },
    },
    completadas: progreso.completadas,
    total: progreso.total,
    porcentaje: progreso.porcentaje,
    leccionActualId: progreso.leccionActualId,
  };
}

export async function listarMisInscripciones(estudianteId) {
  const inscripciones = await repositorio.listarInscripcionesConProgreso(estudianteId);
  return inscripciones.map(formatearInscripcion);
}

function formatearLeccionDelTemario({ leccion, progreso, estado }) {
  const base = { id: leccion.id, titulo: leccion.titulo, tipo: leccion.tipo, orden: leccion.orden, estado };
  if (leccion.tipo !== tiposLeccion.cuestionario) return base;
  return { ...base, intentos: progreso?.intentos ?? 0, mejorNota: progreso?.mejorNota ?? null };
}

export async function obtenerProgresoDelCurso(inscripcion, curso) {
  const progreso = await calcularProgresoDeInscripcion(inscripcion);
  return {
    cursoId: curso.id,
    titulo: curso.titulo,
    completadas: progreso.completadas,
    total: progreso.total,
    porcentaje: progreso.porcentaje,
    completado: progreso.completado,
    leccionActualId: progreso.leccionActualId,
    lecciones: progreso.estados.map(formatearLeccionDelTemario),
  };
}

function datosBaseLeccion(leccion) {
  return { id: leccion.id, cursoId: leccion.cursoId, titulo: leccion.titulo, tipo: leccion.tipo, orden: leccion.orden };
}

async function formatearCuestionario(leccion, progreso) {
  const preguntas = await repositorio.listarPreguntasSinRespuesta(leccion.id);
  const intentos = progreso?.intentos ?? 0;
  return {
    ...datosBaseLeccion(leccion),
    notaMinima: leccion.notaMinima,
    preguntas: preguntas.map(({ id, enunciado, opciones }) => ({ id, enunciado, opciones })),
    intentos,
    intentosRestantes: Math.max(maximoIntentos - intentos, 0),
    mejorNota: progreso?.mejorNota ?? null,
    aprobada: Boolean(progreso?.completada),
  };
}

export async function verLeccion(inscripcion, leccion) {
  const progreso = await calcularProgresoDeInscripcion(inscripcion);
  const item = verificarDesbloqueo(progreso, leccion);
  if (leccion.tipo === tiposLeccion.cuestionario) return formatearCuestionario(leccion, item.progreso);
  return {
    ...datosBaseLeccion(leccion),
    contenido: leccion.contenido,
    videoUrl: leccion.videoUrl,
    completada: Boolean(item.progreso?.completada),
  };
}

export async function completarLeccion(inscripcion, leccion) {
  if (leccion.tipo === tiposLeccion.cuestionario) {
    throw AppError.unprocessable('LECCION_ES_CUESTIONARIO', 'Un cuestionario se completa aprobándolo');
  }
  return sequelize.transaction(async (transaccion) => {
    const progreso = await calcularProgresoDeInscripcion(inscripcion, transaccion);
    verificarDesbloqueo(progreso, leccion);
    await repositorio.marcarCompletada(inscripcion.id, leccion.id, transaccion);
    const progresoCurso = await cerrarProgreso(inscripcion, transaccion);
    return { leccionId: leccion.id, completada: true, progresoCurso };
  });
}
