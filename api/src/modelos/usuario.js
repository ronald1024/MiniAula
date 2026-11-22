import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import { roles } from '../constants/enums.js';

export const Usuario = sequelize.define(
  'Usuario',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING(100), allowNull: false },
    email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
    passwordHash: { type: DataTypes.STRING(60), allowNull: false },
    rol: { type: DataTypes.ENUM(...Object.values(roles)), allowNull: false },
  },
  {
    tableName: 'usuarios',
    defaultScope: { attributes: { exclude: ['passwordHash'] } },
    scopes: { conPassword: { attributes: { include: ['passwordHash'] } } },
  },
);

Usuario.prototype.toJSON = function aJson() {
  const { passwordHash, actualizadoEn, ...publico } = this.get();
  return publico;
};
