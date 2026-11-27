import { Op } from 'sequelize';
import { estadosCurso, tiposLeccion } from '../../constants/enums.js';
import { Curso, Inscripcion, Leccion, Usuario, sequelize } from '../../modelos/index.js';

const totalLecciones = [
  sequelize.literal('(SELECT COUNT(*) FROM lecciones WHERE lecciones.cursoId = `Curso`.`id`)'),
  'totalLecciones',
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
