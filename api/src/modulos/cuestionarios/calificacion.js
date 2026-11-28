import { AppError } from '../../utils/AppError.js';

function errorRespuestas(mensaje) {
  return AppError.unprocessable('RESPUESTAS_INVALIDAS', mensaje);
}

export function validarRespuestas(preguntas, respuestas) {
  if (preguntas.length === 0) throw errorRespuestas('El cuestionario todavía no tiene preguntas');
  const preguntasPorId = new Map(preguntas.map((pregunta) => [pregunta.id, pregunta]));
  const respondidas = new Set();

  for (const { preguntaId, indice } of respuestas) {
    const pregunta = preguntasPorId.get(preguntaId);
    if (!pregunta) throw errorRespuestas(`La pregunta ${preguntaId} no es de este cuestionario`);
    if (respondidas.has(preguntaId)) throw errorRespuestas(`La pregunta ${preguntaId} está respondida dos veces`);
    if (indice >= pregunta.opciones.length) throw errorRespuestas(`La respuesta a la pregunta ${preguntaId} no es una opción válida`);
    respondidas.add(preguntaId);
  }

  if (respondidas.size !== preguntas.length) throw errorRespuestas('Debes responder todas las preguntas');
}

export function calificar(preguntas, respuestas) {
  const elegidas = new Map(respuestas.map(({ preguntaId, indice }) => [preguntaId, indice]));
  const correctas = preguntas.filter((pregunta) => elegidas.get(pregunta.id) === pregunta.indiceCorrecto).length;
  const totalPreguntas = preguntas.length;
  return { correctas, totalPreguntas, nota: Math.round((correctas / totalPreguntas) * 100) };
}
