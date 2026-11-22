import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import { estadosCurso, niveles } from '../constants/enums.js';

export const Curso = sequelize.define(
  'Curso',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    titulo: { type: DataTypes.STRING(150), allowNull: false },
    descripcion: { type: DataTypes.TEXT, allowNull: false },
    categoria: { type: DataTypes.STRING(50), allowNull: false },
    nivel: { type: DataTypes.ENUM(...niveles), allowNull: false },
    estado: {
      type: DataTypes.ENUM(...Object.values(estadosCurso)),
      allowNull: false,
      defaultValue: estadosCurso.borrador,
    },
    portadaUrl: { type: DataTypes.STRING(500), allowNull: true },
    instructorId: { type: DataTypes.INTEGER, allowNull: false },
  },
  { tableName: 'cursos' },
);
