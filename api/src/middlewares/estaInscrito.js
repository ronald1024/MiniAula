import { Inscripcion } from '../modelos/index.js';
import { AppError } from '../utils/AppError.js';
import { cursoDesdeCurso, cursoDesdeLeccion } from './buscarCurso.js';

function crearVerificacion(buscarCurso) {
  return async (req, res, next) => {
    const curso = await buscarCurso(req);
    const inscripcion = await Inscripcion.findOne({
      where: { cursoId: curso.id, estudianteId: req.user.id },
    });
    if (!inscripcion) {
      throw AppError.forbidden('NO_INSCRITO', 'No estás inscrito en este curso');
    }
    req.curso = curso;
    req.inscripcion = inscripcion;
    next();
  };
}

export const estaInscritoEnElCurso = crearVerificacion(cursoDesdeCurso);
export const estaInscritoEnLaLeccion = crearVerificacion(cursoDesdeLeccion);
