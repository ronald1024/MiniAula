import { http, obtenerDatos } from './http.js';

export function rendirCuestionario(leccionId, respuestas) {
  return obtenerDatos(http.post(`/lecciones/${leccionId}/intentos`, { respuestas }));
}

export function listarPreguntas(leccionId) {
  return obtenerDatos(http.get(`/instructor/lecciones/${leccionId}/preguntas`));
}

export function crearPregunta(leccionId, pregunta) {
  return obtenerDatos(http.post(`/lecciones/${leccionId}/preguntas`, pregunta));
}

export function editarPregunta(preguntaId, pregunta) {
  return obtenerDatos(http.put(`/preguntas/${preguntaId}`, pregunta));
}

export function eliminarPregunta(preguntaId) {
  return http.delete(`/preguntas/${preguntaId}`);
}
