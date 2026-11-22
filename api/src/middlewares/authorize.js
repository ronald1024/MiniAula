import { AppError } from '../utils/AppError.js';

// Exige uno de los roles indicados. Va siempre después de authenticate.
// Uso: router.post('/cursos', authenticate, authorize('instructor'), ...)
export const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.rol)) {
    return next(AppError.forbidden('ROL_NO_PERMITIDO', 'Tu rol no tiene permiso para esta acción'));
  }
  next();
};
