import { AppError } from '../utils/AppError.js';

function responder(res, status, code, message, details = null) {
  return res.status(status).json({ error: { code, message, details } });
}

export function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return responder(res, err.status, err.code, err.message, err.details);
  }

  if (err.type === 'entity.parse.failed') {
    return responder(res, 400, 'VALIDATION_ERROR', 'El cuerpo de la petición no es un JSON válido');
  }

  if (err.type === 'entity.too.large') {
    return responder(res, 400, 'VALIDATION_ERROR', 'El cuerpo de la petición es demasiado grande');
  }

  if (err.name === 'SequelizeUniqueConstraintError') {
    return responder(res, 409, 'CONFLICTO', 'El registro ya existe');
  }

  console.error(err);
  return responder(res, 500, 'ERROR_INTERNO', 'Ocurrió un error inesperado');
}
