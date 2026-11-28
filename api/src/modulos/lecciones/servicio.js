import { estadosCurso, tiposLeccion } from '../../constants/enums.js';
import { AppError } from '../../utils/AppError.js';
import * as repositorio from './repositorio.js';

function formatearLeccion(leccion) {
  const { id, cursoId, titulo, tipo, orden, contenido, videoUrl, notaMinima } = leccion;
  return { id, cursoId, titulo, tipo, orden, contenido, videoUrl, notaMinima };
}

function resumirLeccion({ id, titulo, tipo, orden }) {
  return { id, titulo, tipo, orden };
}

function datosSegunTipo(tipo, { titulo, contenido, videoUrl, notaMinima }) {
  if (tipo === tiposLeccion.cuestionario) return { titulo, notaMinima, contenido: null, videoUrl: null };
  return { titulo, contenido: contenido || null, videoUrl: videoUrl || null, notaMinima: null };
}

export function crearLeccion(cursoId, datos) {
  return repositorio.enTransaccion(async (transaccion) => {
    await repositorio.bloquearCurso(cursoId, transaccion);
    const orden = await repositorio.siguienteOrden(cursoId, transaccion);
    const nueva = { ...datosSegunTipo(datos.tipo, datos), tipo: datos.tipo, cursoId, orden };
    const leccion = await repositorio.crear(nueva, transaccion);
    await repositorio.recalcularCompletado(cursoId, transaccion);
    return formatearLeccion(leccion);
  });
}

export async function editarLeccion(leccion, datos) {
  const actualizada = await repositorio.actualizar(leccion, datosSegunTipo(leccion.tipo, datos));
  return formatearLeccion(actualizada);
}

async function validarQueNoQuedeSinLecciones(cursoId, transaccion) {
  const curso = await repositorio.bloquearCurso(cursoId, transaccion);
  const total = await repositorio.contarLecciones(cursoId, transaccion);
  if (curso.estado === estadosCurso.publicado && total <= 1) {
    throw AppError.unprocessable('CURSO_SIN_LECCIONES', 'Un curso publicado necesita al menos una lección');
  }
}

async function reenumerar(cursoId, transaccion) {
  const lecciones = await repositorio.listarOrdenadas(cursoId, transaccion);
  const ids = lecciones.map((leccion) => leccion.id);
  await repositorio.guardarOrden(lecciones, ids, transaccion);
}

export function eliminarLeccion(leccion) {
  return repositorio.enTransaccion(async (transaccion) => {
    await validarQueNoQuedeSinLecciones(leccion.cursoId, transaccion);
    await repositorio.eliminar(leccion, transaccion);
    await reenumerar(leccion.cursoId, transaccion);
    await repositorio.recalcularCompletado(leccion.cursoId, transaccion);
  });
}

function validarOrden(lecciones, leccionIds) {
  const actuales = new Set(lecciones.map((leccion) => leccion.id));
  const sinRepetir = new Set(leccionIds);
  const mismaCantidad = sinRepetir.size === leccionIds.length && leccionIds.length === actuales.size;
  if (!mismaCantidad || !leccionIds.every((id) => actuales.has(id))) {
    throw AppError.unprocessable('ORDEN_INVALIDO', 'La lista debe tener todas las lecciones del curso, una vez cada una');
  }
}

export function reordenarLecciones(cursoId, leccionIds) {
  return repositorio.enTransaccion(async (transaccion) => {
    await repositorio.bloquearCurso(cursoId, transaccion);
    const lecciones = await repositorio.listarOrdenadas(cursoId, transaccion);
    validarOrden(lecciones, leccionIds);
    await repositorio.guardarOrden(lecciones, leccionIds, transaccion);
    const ordenadas = await repositorio.listarOrdenadas(cursoId, transaccion);
    return ordenadas.map(resumirLeccion);
  });
}
