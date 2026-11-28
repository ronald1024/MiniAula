import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const Inscripcion = sequelize.define(
  'Inscripcion',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    estudianteId: { type: DataTypes.INTEGER, allowNull: false },
    cursoId: { type: DataTypes.INTEGER, allowNull: false },
    completado: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  },
  {
    tableName: 'inscripciones',
    createdAt: 'fechaInscripcion',
    updatedAt: false,
    indexes: [{ unique: true, fields: ['estudianteId', 'cursoId'] }],
  },
);
