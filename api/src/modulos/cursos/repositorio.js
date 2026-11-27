import { Op } from 'sequelize';
import { estadosCurso, tiposLeccion } from '../../constants/enums.js';
import { Curso, Inscripcion, Leccion, Usuario, sequelize } from '../../modelos/index.js';

const totalLecciones = [
  sequelize.literal('(SELECT COUNT(*) FROM lecciones WHERE lecciones.cursoId = `Curso`.`id`)'),
  'totalLecciones',
];

const totalInscritos = [
  sequelize.literal('(SELECT COUNT(*) FROM inscripciones WHERE inscripciones.cursoId = `Curso`.`id`)'),
  'totalInscritos',
];

const totalPreguntas = [
  sequelize.literal('(SELECT COUNT(*) FROM preguntas WHERE preguntas.leccionId = `lecciones`.`id`)'),
  'totalPreguntas',
];

const instructor = { model: Usuario, as: 'instructor', attributes: ['id', 'nombre'] };

function escaparBusqueda(texto) {
  return texto.replace(/[\\%_]/g, '\\$&');
}

function filtrarPublicados({ q, categoria }) {
  const filtro = { estado: estadosCurso.publicado };
  if (q) filtro.titulo = { [Op.like]: `%${escaparBusqueda(q)}%` };
  if (categoria) filtro.categoria = categoria;
  return filtro;
}

const temario = { model: Leccion, as: 'lecciones', attributes: ['id', 'titulo', 'tipo', 'orden'] };

export function buscarPublicadoConTemario(id) {
  return Curso.findOne({
    where: { id, estado: estadosCurso.publicado },
    attributes: { include: [totalLecciones] },
    include: [instructor, temario],
    order: [
      [temario, 'orden', 'ASC'],
      [temario, 'id', 'ASC'],
    ],
  });
}

export async function estaInscrito(cursoId, estudianteId) {
  const total = await Inscripcion.count({ where: { cursoId, estudianteId } });
  return total > 0;
}

export function crear(datos) {
  return Curso.create(datos);
}

export function actualizar(curso, datos) {
  return curso.update(datos);
}

export function contarInscritos(cursoId) {
  return Inscripcion.count({ where: { cursoId } });
}

export function eliminar(curso) {
  return curso.destroy();
}

export function contarLecciones(cursoId) {
  return Leccion.count({ where: { cursoId } });
}

const sinPreguntas = sequelize.literal(
  'NOT EXISTS (SELECT 1 FROM preguntas WHERE preguntas.leccionId = `Leccion`.`id`)',
);

export function listarCuestionariosSinPreguntas(cursoId) {
  return Leccion.findAll({
    where: { cursoId, tipo: tiposLeccion.cuestionario, [Op.and]: sinPreguntas },
    attributes: ['id', 'titulo'],
    order: [['orden', 'ASC']],
  });
}

export function listarPublicados({ q, categoria, limit, offset }) {
  return Curso.findAndCountAll({
    where: filtrarPublicados({ q, categoria }),
    attributes: { include: [totalLecciones] },
    include: instructor,
    order: [
      ['creadoEn', 'DESC'],
      ['id', 'DESC'],
    ],
    limit,
    offset,
  });
}

export function listarDelInstructor(instructorId) {
  return Curso.findAll({
    where: { instructorId },
    attributes: ['id', 'titulo', 'estado', 'categoria', 'nivel', 'portadaUrl', 'actualizadoEn', totalLecciones, totalInscritos],
    order: [
      ['actualizadoEn', 'DESC'],
      ['id', 'DESC'],
    ],
  });
}

const leccionesCompletas = {
  model: Leccion,
  as: 'lecciones',
  attributes: ['id', 'titulo', 'tipo', 'orden', 'contenido', 'videoUrl', 'notaMinima', totalPreguntas],
};

export function buscarParaEditor(id) {
  return Curso.findByPk(id, {
    attributes: ['id', 'titulo', 'descripcion', 'categoria', 'nivel', 'portadaUrl', 'estado', totalInscritos],
    include: leccionesCompletas,
    order: [
      [leccionesCompletas, 'orden', 'ASC'],
      [leccionesCompletas, 'id', 'ASC'],
    ],
  });
}
