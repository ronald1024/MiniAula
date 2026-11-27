import { http, obtenerDatos } from './http.js';

export function obtenerResumenCurso(cursoId) {
  return obtenerDatos(http.get(`/instructor/cursos/${encodeURIComponent(cursoId)}/resumen`));
}
