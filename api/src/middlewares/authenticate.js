import { AppError } from '../utils/AppError.js';
import { verifyToken } from '../utils/jwt.js';

function leerToken(req) {
  const [tipo, token] = (req.headers.authorization ?? '').split(' ');
  return tipo === 'Bearer' && token ? token : null;
}

// Exige un token válido. Deja el usuario en req.user = { id, rol } (RT-B02).
export function authenticate(req, res, next) {
  const token = leerToken(req);
  if (!token) {
    return next(AppError.unauthorized('TOKEN_REQUERIDO', 'Debes iniciar sesión'));
  }

  try {
    const payload = verifyToken(token);
    req.user = { id: Number(payload.sub), rol: payload.rol };
    next();
  } catch {
    next(AppError.unauthorized('TOKEN_INVALIDO', 'La sesión no es válida o expiró'));
  }
}

// Para rutas públicas que cambian un poco si hay sesión (GET /cursos/:id agrega "inscrito").
// Si no hay token, o no es válido, sigue como público.
export function optionalAuth(req, res, next) {
  const token = leerToken(req);
  if (token) {
    try {
      const payload = verifyToken(token);
      req.user = { id: Number(payload.sub), rol: payload.rol };
    } catch {
      // Token inválido en una ruta pública: se ignora
    }
  }
  next();
}
