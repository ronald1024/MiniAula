import { AppError } from '../../utils/AppError.js';
import { signToken } from '../../utils/jwt.js';
import { cifrarPassword, compararPassword } from '../../utils/password.js';
import * as repositorioUsuarios from '../usuarios/repositorio.js';
import { errorEmailEnUso } from '../usuarios/servicio.js';

function crearSesion(usuario) {
  return { token: signToken(usuario), usuario };
}

async function crearUsuario(datos) {
  try {
    return await repositorioUsuarios.crear(datos);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') throw errorEmailEnUso();
    throw error;
  }
}

export async function registrar({ nombre, email, password, rol }) {
  if (await repositorioUsuarios.existeEmail(email)) throw errorEmailEnUso();
  const passwordHash = await cifrarPassword(password);
  const creado = await crearUsuario({ nombre, email, passwordHash, rol });
  const usuario = await repositorioUsuarios.buscarPorId(creado.id);
  return crearSesion(usuario);
}

export async function iniciarSesion({ email, password }) {
  const usuario = await repositorioUsuarios.buscarPorEmailConPassword(email);
  const coincide = await compararPassword(password, usuario?.passwordHash);
  if (!usuario || !coincide) {
    throw AppError.unauthorized('CREDENCIALES_INVALIDAS', 'Email o contraseña incorrectos');
  }
  return crearSesion(usuario);
}
