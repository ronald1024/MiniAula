import { Pregunta, Progreso } from '../../modelos/index.js';

const atributosPregunta = ['id', 'leccionId', 'enunciado', 'opciones', 'indiceCorrecto'];

export function listarPreguntasConRespuesta(leccionId, transaccion = null) {
  return Pregunta.scope('conRespuesta').findAll({
    where: { leccionId },
    attributes: atributosPregunta,
    order: [['id', 'ASC']],
    transaction: transaccion,
  });
}

export function contarPreguntas(leccionId) {
  return Pregunta.count({ where: { leccionId } });
}

export async function crearPregunta(leccionId, datos) {
  const pregunta = await Pregunta.create({ leccionId, ...datos });
  return buscarPreguntaConRespuesta(pregunta.id);
}

export function buscarPreguntaConRespuesta(id) {
  return Pregunta.scope('conRespuesta').findByPk(id, { attributes: atributosPregunta });
}

export async function actualizarPregunta(id, datos) {
  await Pregunta.update(datos, { where: { id } });
  return buscarPreguntaConRespuesta(id);
}

export function eliminarPregunta(id) {
  return Pregunta.destroy({ where: { id } });
}

export function asegurarProgreso(inscripcionId, leccionId) {
  return Progreso.findCreateFind({
    where: { inscripcionId, leccionId },
    defaults: { completada: false, intentos: 0 },
  });
}

export function bloquearProgreso(inscripcionId, leccionId, transaccion) {
  return Progreso.findOne({
    where: { inscripcionId, leccionId },
    transaction: transaccion,
    lock: transaccion.LOCK.UPDATE,
  });
}

export function guardarIntento(progreso, datos, transaccion) {
  return progreso.update(datos, { transaction: transaccion });
}
