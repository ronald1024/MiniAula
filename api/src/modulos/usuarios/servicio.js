import { AppError } from '../../utils/AppError.js';
import { cifrarPassword, compararPassword } from '../../utils/password.js';
import * as repositorio from './repositorio.js';

export function errorEmailEnUso() {
  return AppError.conflict('EMAIL_EN_USO', 'Ese email ya está registrado');
}

function errorSesionInvalida() {
  return AppError.unauthorized('TOKEN_INVALIDO', 'La sesión no es válida o expiró');
}

export async function obtenerPerfil(id) {
  const usuario = await repositorio.buscarPorId(id);
  if (!usuario) throw errorSesionInvalida();
  return usuario;
}

async function validarEmailLibre(email, id) {
  if (email && (await repositorio.existeEmail(email, id))) throw errorEmailEnUso();
}

async function prepararPassword(usuario, passwordActual, passwordNueva) {
  if (!passwordNueva) return {};
  const coincide = await compararPassword(passwordActual, usuario.passwordHash);
  if (!coincide) {
    throw AppError.unprocessable('PASSWORD_ACTUAL_INCORRECTA', 'La contraseña actual no es correcta');
  }
  return { passwordHash: await cifrarPassword(passwordNueva) };
}

function quitarVacios(datos) {
  return Object.fromEntries(Object.entries(datos).filter(([, valor]) => valor !== undefined));
}

export async function actualizarPerfil(id, { nombre, email, passwordActual, passwordNueva }) {
  const usuario = await repositorio.buscarPorIdConPassword(id);
  if (!usuario) throw errorSesionInvalida();
  await validarEmailLibre(email, id);
  const cambioPassword = await prepararPassword(usuario, passwordActual, passwordNueva);
  await repositorio.actualizar(usuario, quitarVacios({ nombre, email, ...cambioPassword }));
  return repositorio.buscarPorId(id);
}
