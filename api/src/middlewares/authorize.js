import { AppError } from '../utils/AppError.js';

export const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.rol)) {
    return next(AppError.forbidden('ROL_NO_PERMITIDO', 'Tu rol no tiene permiso para esta acción'));
  }
  next();
};
