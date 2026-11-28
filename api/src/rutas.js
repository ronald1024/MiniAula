import { Router } from 'express';
import rutasAutenticacion from './modulos/autenticacion/rutas.js';
import rutasUsuarios from './modulos/usuarios/rutas.js';
import rutasCursos from './modulos/cursos/rutas.js';
import rutasLecciones from './modulos/lecciones/rutas.js';
import rutasPanel from './modulos/panel/rutas.js';
import rutasInscripciones from './modulos/inscripciones/rutas.js';
import rutasCuestionarios from './modulos/cuestionarios/rutas.js';

const rutas = Router();

rutas.use(rutasAutenticacion);
rutas.use(rutasUsuarios);
rutas.use(rutasCursos);
rutas.use(rutasLecciones);
rutas.use(rutasPanel);
rutas.use(rutasInscripciones);
rutas.use(rutasCuestionarios);

export default rutas;
