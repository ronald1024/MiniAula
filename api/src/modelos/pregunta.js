import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const Pregunta = sequelize.define(
  'Pregunta',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    leccionId: { type: DataTypes.INTEGER, allowNull: false },
    enunciado: { type: DataTypes.STRING(500), allowNull: false },
    opciones: { type: DataTypes.JSON, allowNull: false },
    indiceCorrecto: { type: DataTypes.INTEGER, allowNull: false },
  },
  {
    tableName: 'preguntas',
    defaultScope: { attributes: { exclude: ['indiceCorrecto'] } },
    scopes: { conRespuesta: { attributes: { include: ['indiceCorrecto'] } } },
  },
);
