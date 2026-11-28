import { AppError } from '../utils/AppError.js';
import { verifyToken } from '../utils/jwt.js';

function leerToken(req) {
  const [tipo, token] = (req.headers.authorization ?? '').split(' ');
  return tipo === 'Bearer' && token ? token : null;
}

function leerUsuario(token) {
  const payload = verifyToken(token);
  return { id: Number(payload.sub), rol: payload.rol };
}

export function authenticate(req, res, next) {
  const token = leerToken(req);
  if (!token) {
    return next(AppError.unauthorized('TOKEN_REQUERIDO', 'Debes iniciar sesión'));
  }

  try {
    req.user = leerUsuario(token);
    next();
  } catch {
    next(AppError.unauthorized('TOKEN_INVALIDO', 'La sesión no es válida o expiró'));
  }
}

export function optionalAuth(req, res, next) {
  const token = leerToken(req);
  if (token) {
    try {
      req.user = leerUsuario(token);
    } catch {
      req.user = undefined;
    }
  }
  next();
}
