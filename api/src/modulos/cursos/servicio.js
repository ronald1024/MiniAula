import { roles } from '../../constants/enums.js';
import { AppError } from '../../utils/AppError.js';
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

async function verInscripcion(cursoId, usuario) {
  if (usuario?.rol !== roles.estudiante) return {};
  return { inscrito: await repositorio.estaInscrito(cursoId, usuario.id) };
}

export async function obtenerDetalle(id, usuario) {
  const curso = await repositorio.buscarPublicadoConTemario(id);
  if (!curso) throw AppError.notFound('CURSO_NO_ENCONTRADO', 'El curso no existe');
  return {
    ...resumirCurso(curso),
    ...(await verInscripcion(curso.id, usuario)),
    lecciones: curso.lecciones.map(({ id, titulo, tipo, orden }) => ({ id, titulo, tipo, orden })),
  };
}

export function crearCurso(instructorId, datos) {
  return repositorio.crear({ ...datos, instructorId });
}

export function editarCurso(curso, datos) {
  return repositorio.actualizar(curso, datos);
}

function errorCursoConInscritos() {
  return AppError.conflict('CURSO_CON_INSCRITOS', 'El curso tiene inscritos: solo se puede archivar');
}

async function borrarSiNoHayInscritos(curso) {
  try {
    await repositorio.eliminar(curso);
  } catch (error) {
    if (error.name === 'SequelizeForeignKeyConstraintError') throw errorCursoConInscritos();
    throw error;
  }
}

export async function eliminarCurso(curso) {
  const inscritos = await repositorio.contarInscritos(curso.id);
  if (inscritos > 0) throw errorCursoConInscritos();
  await borrarSiNoHayInscritos(curso);
}
