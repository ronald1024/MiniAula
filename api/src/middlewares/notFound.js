import { AppError } from '../utils/AppError.js';

export function notFound(req, res, next) {
  next(AppError.notFound('RUTA_NO_ENCONTRADA', `No existe la ruta ${req.method} ${req.originalUrl}`));
}
