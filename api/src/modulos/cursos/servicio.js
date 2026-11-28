import { estadosCurso, roles } from '../../constants/enums.js';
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

const transiciones = {
  [estadosCurso.borrador]: [estadosCurso.publicado],
  [estadosCurso.publicado]: [estadosCurso.archivado],
  [estadosCurso.archivado]: [estadosCurso.publicado],
};

function validarTransicion(actual, nuevo) {
  if (!transiciones[actual].includes(nuevo)) {
    throw AppError.unprocessable('TRANSICION_INVALIDA', `No se puede pasar de ${actual} a ${nuevo}`);
  }
}

async function validarLecciones(cursoId) {
  const total = await repositorio.contarLecciones(cursoId);
  if (total === 0) {
    throw AppError.unprocessable('CURSO_SIN_LECCIONES', 'El curso necesita al menos una lección para publicarse');
  }
}

async function validarCuestionarios(cursoId) {
  const vacios = await repositorio.listarCuestionariosSinPreguntas(cursoId);
  if (vacios.length > 0) {
    const detalles = vacios.map(({ id, titulo }) => ({ leccionId: id, titulo }));
    throw AppError.unprocessable('CUESTIONARIO_SIN_PREGUNTAS', 'Cada cuestionario necesita al menos una pregunta', detalles);
  }
}

export async function cambiarEstado(curso, estado) {
  validarTransicion(curso.estado, estado);
  if (estado === estadosCurso.publicado) {
    await validarLecciones(curso.id);
    await validarCuestionarios(curso.id);
  }
  return repositorio.actualizar(curso, { estado });
}

function resumirCursoInstructor(curso) {
  const { id, titulo, estado, categoria, nivel, portadaUrl, actualizadoEn } = curso;
  return {
    id,
    titulo,
    estado,
    categoria,
    nivel,
    portadaUrl,
    totalLecciones: Number(curso.get('totalLecciones')),
    totalInscritos: Number(curso.get('totalInscritos')),
    actualizadoEn,
  };
}

export async function listarDelInstructor(instructorId) {
  const cursos = await repositorio.listarDelInstructor(instructorId);
  return cursos.map(resumirCursoInstructor);
}

function prepararLeccionEditor(leccion) {
  const { id, titulo, tipo, orden, contenido, videoUrl, notaMinima } = leccion;
  const totalPreguntas = Number(leccion.get('totalPreguntas'));
  return { id, titulo, tipo, orden, contenido, videoUrl, notaMinima, totalPreguntas };
}

export async function obtenerParaEditor(cursoId) {
  const curso = await repositorio.buscarParaEditor(cursoId);
  const { id, titulo, descripcion, categoria, nivel, portadaUrl, estado } = curso;
  return {
    id,
    titulo,
    descripcion,
    categoria,
    nivel,
    portadaUrl,
    estado,
    totalInscritos: Number(curso.get('totalInscritos')),
    lecciones: curso.lecciones.map(prepararLeccionEditor),
  };
}
