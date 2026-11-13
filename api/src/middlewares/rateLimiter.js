import rateLimit from 'express-rate-limit';
import { AppError } from '../utils/AppError.js';

// Límite de intentos de login (RT-B06): 5 intentos fallidos cada 15 minutos por IP.
// Los logins correctos no cuentan, así se puede entrar y salir varias veces durante la demo.
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (req, res, next) => {
    next(
      new AppError(429, 'DEMASIADOS_INTENTOS', 'Demasiados intentos de inicio de sesión. Intenta de nuevo en 15 minutos.'),
    );
  },
});
