import { Op } from 'sequelize';
import { Usuario } from '../../modelos/index.js';

export function buscarPorId(id) {
  return Usuario.findByPk(id);
}

export function buscarPorIdConPassword(id) {
  return Usuario.scope('conPassword').findByPk(id);
}

export function buscarPorEmailConPassword(email) {
  return Usuario.scope('conPassword').findOne({ where: { email } });
}

export async function existeEmail(email, idExcluido = null) {
  const where = idExcluido ? { email, id: { [Op.ne]: idExcluido } } : { email };
  const total = await Usuario.count({ where });
  return total > 0;
}

export function crear(datos) {
  return Usuario.create(datos);
}

export function actualizar(usuario, datos) {
  return usuario.update(datos);
}
