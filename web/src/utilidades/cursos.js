export const nombresNivel = { basico: 'Básico', intermedio: 'Intermedio', avanzado: 'Avanzado' };

export const nombresEstado = { borrador: 'Borrador', publicado: 'Publicado', archivado: 'Archivado' };

export const accionesPorEstado = {
  borrador: [{ estado: 'publicado', texto: 'Publicar' }],
  publicado: [{ estado: 'archivado', texto: 'Archivar' }],
  archivado: [{ estado: 'publicado', texto: 'Volver a publicar' }],
};

export function textoLecciones(total) {
  return `${total} ${total === 1 ? 'lección' : 'lecciones'}`;
}

export function textoInscritos(total) {
  return `${total} ${total === 1 ? 'inscrito' : 'inscritos'}`;
}

export function formatearFecha(fecha) {
  return new Date(fecha).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
}
