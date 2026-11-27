import { Inscripcion, Leccion, Progreso } from '../../modelos/index.js';

export function listarLecciones(cursoId) {
  return Leccion.findAll({
    where: { cursoId },
    attributes: ['id', 'titulo', 'tipo', 'orden'],
    order: [
      ['orden', 'ASC'],
      ['id', 'ASC'],
    ],
  });
}

export function listarInscripcionesConProgreso(cursoId) {
  return Inscripcion.findAll({
    where: { cursoId },
    attributes: ['id', 'completado'],
    include: { model: Progreso, as: 'progresos', attributes: ['leccionId', 'completada', 'mejorNota'] },
  });
}
