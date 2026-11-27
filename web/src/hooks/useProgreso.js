import { useFetch } from './useFetch.js';
import { obtenerProgresoCurso } from '../servicios/inscripciones.js';

export function useProgreso(cursoId) {
  return useFetch(() => (cursoId ? obtenerProgresoCurso(cursoId) : Promise.resolve(null)), [cursoId]);
}

export function buscarSiguienteLeccion(progreso, leccionId) {
  const lecciones = progreso?.lecciones ?? [];
  const posicion = lecciones.findIndex((leccion) => leccion.id === leccionId);
  return posicion >= 0 ? (lecciones[posicion + 1] ?? null) : null;
}
