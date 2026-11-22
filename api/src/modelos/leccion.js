import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import { tiposLeccion } from '../constants/enums.js';

export const Leccion = sequelize.define(
  'Leccion',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    cursoId: { type: DataTypes.INTEGER, allowNull: false },
    titulo: { type: DataTypes.STRING(150), allowNull: false },
    tipo: { type: DataTypes.ENUM(...Object.values(tiposLeccion)), allowNull: false },
    contenido: { type: DataTypes.TEXT, allowNull: true },
    videoUrl: { type: DataTypes.STRING(500), allowNull: true },
    orden: { type: DataTypes.INTEGER, allowNull: false },
    notaMinima: { type: DataTypes.INTEGER, allowNull: true },
  },
  { tableName: 'lecciones' },
);
