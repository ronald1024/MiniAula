import { calcularResumen } from './calculoPanel.js';
import * as repositorio from './repositorio.js';

export async function obtenerResumen(curso) {
  const [lecciones, inscripciones] = await Promise.all([
    repositorio.listarLecciones(curso.id),
    repositorio.listarInscripcionesConProgreso(curso.id),
  ]);
  return { curso: { id: curso.id, titulo: curso.titulo }, ...calcularResumen(lecciones, inscripciones) };
}
