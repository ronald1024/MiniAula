import { http, obtenerDatos } from './http.js';

export function crearLeccion(cursoId, datos) {
  return obtenerDatos(http.post(`/cursos/${encodeURIComponent(cursoId)}/lecciones`, datos));
}

export function editarLeccion(leccionId, datos) {
  return obtenerDatos(http.put(`/lecciones/${encodeURIComponent(leccionId)}`, datos));
}

export function eliminarLeccion(leccionId) {
  return http.delete(`/lecciones/${encodeURIComponent(leccionId)}`);
}

export function reordenarLecciones(cursoId, leccionIds) {
  return obtenerDatos(http.patch(`/cursos/${encodeURIComponent(cursoId)}/lecciones/orden`, { leccionIds }));
}
