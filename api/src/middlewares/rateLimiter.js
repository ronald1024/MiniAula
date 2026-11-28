import rateLimit from 'express-rate-limit';
import { AppError } from '../utils/AppError.js';

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (req, res, next) => {
    next(
      AppError.tooManyRequests(
        'DEMASIADOS_INTENTOS',
        'Demasiados intentos de inicio de sesión. Intenta de nuevo en 15 minutos.',
      ),
    );
  },
});
