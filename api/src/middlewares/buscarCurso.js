import { Curso, Leccion, Pregunta } from '../modelos/index.js';
import { AppError } from '../utils/AppError.js';
import { leerId } from '../utils/parametros.js';

export async function cursoDesdeCurso(req) {
  const curso = await Curso.findByPk(leerId(req));
  if (!curso) throw AppError.notFound('CURSO_NO_ENCONTRADO', 'El curso no existe');
  return curso;
}

export async function cursoDesdeLeccion(req) {
  const leccion = await Leccion.findByPk(leerId(req), { include: { model: Curso, as: 'curso' } });
  if (!leccion) throw AppError.notFound('LECCION_NO_ENCONTRADA', 'La lección no existe');
  req.leccion = leccion;
  return leccion.curso;
}

export async function cursoDesdePregunta(req) {
  const pregunta = await Pregunta.findByPk(leerId(req), {
    include: { model: Leccion, as: 'leccion', include: { model: Curso, as: 'curso' } },
  });
  if (!pregunta) throw AppError.notFound('PREGUNTA_NO_ENCONTRADA', 'La pregunta no existe');
  req.pregunta = pregunta;
  req.leccion = pregunta.leccion;
  return pregunta.leccion.curso;
}
