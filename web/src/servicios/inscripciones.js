import { http, obtenerDatos } from './http.js';

export function inscribirse(cursoId) {
  return obtenerDatos(http.post(`/cursos/${cursoId}/inscripcion`));
}

export function listarMisInscripciones() {
  return obtenerDatos(http.get('/inscripciones/mias'));
}

export function obtenerProgresoCurso(cursoId) {
  return obtenerDatos(http.get(`/cursos/${cursoId}/progreso`));
}

export function obtenerLeccion(leccionId) {
  return obtenerDatos(http.get(`/lecciones/${leccionId}`));
}

export function completarLeccion(leccionId) {
  return obtenerDatos(http.post(`/lecciones/${leccionId}/completar`));
}
