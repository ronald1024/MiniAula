import { Router } from 'express';
import { validate } from '../../middlewares/validate.js';
import { esquemaCatalogo } from './esquemas.js';
import * as controlador from './controlador.js';

const rutas = Router();

rutas.get('/categorias', controlador.listarCategorias);
rutas.get('/cursos', validate({ query: esquemaCatalogo }), controlador.listarCatalogo);

export default rutas;
