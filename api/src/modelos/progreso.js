import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const Progreso = sequelize.define(
  'Progreso',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    inscripcionId: { type: DataTypes.INTEGER, allowNull: false },
    leccionId: { type: DataTypes.INTEGER, allowNull: false },
    completada: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    intentos: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    mejorNota: { type: DataTypes.INTEGER, allowNull: true },
  },
  {
    tableName: 'progresos',
    createdAt: false,
    indexes: [{ unique: true, fields: ['inscripcionId', 'leccionId'] }],
  },
);
