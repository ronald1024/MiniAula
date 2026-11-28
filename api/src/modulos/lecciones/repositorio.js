import { Curso, Leccion, sequelize } from '../../modelos/index.js';

const recalculoCompletado = `
  UPDATE inscripciones AS i
  SET i.completado = (
    (SELECT COUNT(*) FROM lecciones AS l WHERE l.cursoId = i.cursoId) > 0
    AND (SELECT COUNT(*) FROM lecciones AS l WHERE l.cursoId = i.cursoId) = (
      SELECT COUNT(*) FROM progresos AS p
      JOIN lecciones AS l ON l.id = p.leccionId
      WHERE p.inscripcionId = i.id AND p.completada = 1 AND l.cursoId = i.cursoId
    )
  )
  WHERE i.cursoId = :cursoId`;

export function enTransaccion(trabajo) {
  return sequelize.transaction(trabajo);
}

export function bloquearCurso(cursoId, transaccion) {
  return Curso.findByPk(cursoId, { lock: transaccion.LOCK.UPDATE, transaction: transaccion });
}

export async function siguienteOrden(cursoId, transaccion) {
  const maximo = await Leccion.max('orden', { where: { cursoId }, transaction: transaccion });
  return (maximo ?? 0) + 1;
}

export function crear(datos, transaccion) {
  return Leccion.create(datos, { transaction: transaccion });
}

export function actualizar(leccion, datos) {
  return leccion.update(datos);
}

export function contarLecciones(cursoId, transaccion) {
  return Leccion.count({ where: { cursoId }, transaction: transaccion });
}

export function eliminar(leccion, transaccion) {
  return leccion.destroy({ transaction: transaccion });
}

export function listarOrdenadas(cursoId, transaccion) {
  return Leccion.findAll({
    where: { cursoId },
    attributes: ['id', 'titulo', 'tipo', 'orden'],
    order: [
      ['orden', 'ASC'],
      ['id', 'ASC'],
    ],
    transaction: transaccion,
  });
}

export async function guardarOrden(lecciones, idsEnOrden, transaccion) {
  const ordenActual = new Map(lecciones.map((leccion) => [leccion.id, leccion.orden]));
  for (const [posicion, id] of idsEnOrden.entries()) {
    const orden = posicion + 1;
    if (ordenActual.get(id) !== orden) {
      await Leccion.update({ orden }, { where: { id }, transaction: transaccion });
    }
  }
}

export function recalcularCompletado(cursoId, transaccion) {
  return sequelize.query(recalculoCompletado, { replacements: { cursoId }, transaction: transaccion });
}
