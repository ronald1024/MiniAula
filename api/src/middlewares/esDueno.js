import { AppError } from '../utils/AppError.js';
import { cursoDesdeCurso, cursoDesdeLeccion, cursoDesdePregunta } from './buscarCurso.js';

function crearVerificacion(buscarCurso) {
  return async (req, res, next) => {
    const curso = await buscarCurso(req);
    if (curso.instructorId !== req.user.id) {
      throw AppError.forbidden('NO_ES_DUENO', 'No eres el dueño de este curso');
    }
    req.curso = curso;
    next();
  };
}

export const esDuenoDelCurso = crearVerificacion(cursoDesdeCurso);
export const esDuenoDeLaLeccion = crearVerificacion(cursoDesdeLeccion);
export const esDuenoDeLaPregunta = crearVerificacion(cursoDesdePregunta);
