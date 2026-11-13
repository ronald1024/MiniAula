import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function signToken(usuario) {
  return jwt.sign({ rol: usuario.rol }, env.JWT_SECRET, {
    subject: String(usuario.id),
    expiresIn: env.JWT_EXPIRES_IN,
  });
}

// Lanza un error si el token es inválido o expiró
export function verifyToken(token) {
  return jwt.verify(token, env.JWT_SECRET);
}
