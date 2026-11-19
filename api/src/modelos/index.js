import { sequelize } from '../config/database.js';
import { Usuario } from './usuario.js';
import { Curso } from './curso.js';
import { Leccion } from './leccion.js';
import { Pregunta } from './pregunta.js';
import { Inscripcion } from './inscripcion.js';
import { Progreso } from './progreso.js';

Usuario.hasMany(Curso, { foreignKey: 'instructorId', as: 'cursos' });
Curso.belongsTo(Usuario, { foreignKey: 'instructorId', as: 'instructor' });

Curso.hasMany(Leccion, { foreignKey: 'cursoId', as: 'lecciones' });
Leccion.belongsTo(Curso, { foreignKey: 'cursoId', as: 'curso' });

Leccion.hasMany(Pregunta, { foreignKey: 'leccionId', as: 'preguntas' });
Pregunta.belongsTo(Leccion, { foreignKey: 'leccionId', as: 'leccion' });

Usuario.hasMany(Inscripcion, { foreignKey: 'estudianteId', as: 'inscripciones' });
Inscripcion.belongsTo(Usuario, { foreignKey: 'estudianteId', as: 'estudiante' });

Curso.hasMany(Inscripcion, { foreignKey: 'cursoId', as: 'inscripciones' });
Inscripcion.belongsTo(Curso, { foreignKey: 'cursoId', as: 'curso' });

Inscripcion.hasMany(Progreso, { foreignKey: 'inscripcionId', as: 'progresos' });
Progreso.belongsTo(Inscripcion, { foreignKey: 'inscripcionId', as: 'inscripcion' });

Leccion.hasMany(Progreso, { foreignKey: 'leccionId', as: 'progresos' });
Progreso.belongsTo(Leccion, { foreignKey: 'leccionId', as: 'leccion' });

export { sequelize, Usuario, Curso, Leccion, Pregunta, Inscripcion, Progreso };
