import { AppError } from '../utils/AppError.js';

// Middleware centralizado de errores (RT-B05). Todo error termina aquí con el formato único:
// { error: { code, message, details } }
// eslint-disable-next-line no-unused-vars -- Express necesita los 4 parámetros para reconocerlo
export function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.status).json({
      error: { code: err.code, message: err.message, details: err.details },
    });
  }

  // Body que no es un JSON válido (lo lanza express.json)
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: { code: 'VALIDATION_ERROR', message: 'El cuerpo de la petición no es un JSON válido', details: null },
    });
  }

  console.error(err);
  return res.status(500).json({
    error: { code: 'ERROR_INTERNO', message: 'Ocurrió un error inesperado', details: null },
  });
}
