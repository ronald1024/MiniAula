import { Op } from 'sequelize';
import { estadosCurso } from '../../constants/enums.js';
import { Curso, Usuario, sequelize } from '../../modelos/index.js';

const totalLecciones = [
  sequelize.literal('(SELECT COUNT(*) FROM lecciones WHERE lecciones.cursoId = `Curso`.`id`)'),
  'totalLecciones',
];

const instructor = { model: Usuario, as: 'instructor', attributes: ['id', 'nombre'] };

function escaparBusqueda(texto) {
  return texto.replace(/[\%_]/g, '\$&');
}

function filtrarPublicados({ q, categoria }) {
  const filtro = { estado: estadosCurso.publicado };
  if (q) filtro.titulo = { [Op.like]: `%${escaparBusqueda(q)}%` };
  if (categoria) filtro.categoria = categoria;
  return filtro;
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
