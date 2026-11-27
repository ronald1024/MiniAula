import { buildMeta, toLimitOffset } from '../../utils/pagination.js';
import * as repositorio from './repositorio.js';

function resumirCurso(curso) {
  const { id, titulo, descripcion, categoria, nivel, portadaUrl, instructor } = curso;
  return {
    id,
    titulo,
    descripcion,
    categoria,
    nivel,
    portadaUrl,
    instructor: { id: instructor.id, nombre: instructor.nombre },
    totalLecciones: Number(curso.get('totalLecciones')),
  };
}

export async function listarCatalogo({ q, categoria, page, limit }) {
  const pagina = toLimitOffset({ page, limit });
  const { rows, count } = await repositorio.listarPublicados({ q, categoria, ...pagina });
  return { cursos: rows.map(resumirCurso), meta: buildMeta({ page, limit, total: count }) };
}
