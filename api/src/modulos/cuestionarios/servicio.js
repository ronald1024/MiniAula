import { sequelize } from '../../modelos/index.js';
import { estadosCurso, maximoIntentos, tiposLeccion } from '../../constants/enums.js';
import { AppError } from '../../utils/AppError.js';
import { calcularProgresoDeInscripcion, cerrarProgreso, verificarDesbloqueo } from '../inscripciones/servicio.js';
import { calificar, validarRespuestas } from './calificacion.js';
import * as repositorio from './repositorio.js';

function exigirCuestionario(leccion) {
  if (leccion.tipo !== tiposLeccion.cuestionario) {
    throw AppError.unprocessable('LECCION_NO_ES_CUESTIONARIO', 'La lección no es un cuestionario');
  }
}

function formatearPregunta({ id, leccionId, enunciado, opciones, indiceCorrecto }) {
  return { id, leccionId, enunciado, opciones, indiceCorrecto };
}

function calcularResultado(progreso, leccion, calificacion) {
  const mejorNota = Math.max(progreso.mejorNota ?? 0, calificacion.nota);
  return {
    intentos: progreso.intentos + 1,
    mejorNota,
    completada: progreso.completada || mejorNota >= leccion.notaMinima,
  };
}

async function registrarIntento(inscripcion, leccion, respuestas, transaccion) {
  const progreso = await repositorio.bloquearProgreso(inscripcion.id, leccion.id, transaccion);
  if (progreso.intentos >= maximoIntentos) {
    throw AppError.forbidden('SIN_INTENTOS', `Ya usaste los ${maximoIntentos} intentos de este cuestionario`);
  }

  const preguntas = await repositorio.listarPreguntasConRespuesta(leccion.id, transaccion);
  validarRespuestas(preguntas, respuestas);
  const calificacion = calificar(preguntas, respuestas);
  const resultado = calcularResultado(progreso, leccion, calificacion);
  await repositorio.guardarIntento(progreso, resultado, transaccion);

  return {
    nota: calificacion.nota,
    aprobado: calificacion.nota >= leccion.notaMinima,
    correctas: calificacion.correctas,
    totalPreguntas: calificacion.totalPreguntas,
    notaMinima: leccion.notaMinima,
    intento: resultado.intentos,
    intentosRestantes: maximoIntentos - resultado.intentos,
    mejorNota: resultado.mejorNota,
    leccionAprobada: resultado.completada,
    progresoCurso: await cerrarProgreso(inscripcion, transaccion),
  };
}

export async function rendirIntento(inscripcion, leccion, respuestas) {
  exigirCuestionario(leccion);
  verificarDesbloqueo(await calcularProgresoDeInscripcion(inscripcion), leccion);
  await repositorio.asegurarProgreso(inscripcion.id, leccion.id);
  return sequelize.transaction((transaccion) => registrarIntento(inscripcion, leccion, respuestas, transaccion));
}

export async function listarPreguntas(leccion) {
  exigirCuestionario(leccion);
  const preguntas = await repositorio.listarPreguntasConRespuesta(leccion.id);
  return preguntas.map(formatearPregunta);
}

export async function crearPregunta(leccion, datos) {
  exigirCuestionario(leccion);
  return formatearPregunta(await repositorio.crearPregunta(leccion.id, datos));
}

export async function editarPregunta(pregunta, datos) {
  return formatearPregunta(await repositorio.actualizarPregunta(pregunta.id, datos));
}

export async function eliminarPregunta(pregunta, curso) {
  const esUltima = (await repositorio.contarPreguntas(pregunta.leccionId)) <= 1;
  if (curso.estado === estadosCurso.publicado && esUltima) {
    throw AppError.unprocessable(
      'CUESTIONARIO_SIN_PREGUNTAS',
      'No se puede dejar sin preguntas un cuestionario de un curso publicado',
    );
  }
  await repositorio.eliminarPregunta(pregunta.id);
}
