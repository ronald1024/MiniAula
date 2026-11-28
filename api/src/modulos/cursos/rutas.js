import { Router } from 'express';
import { optionalAuth } from '../../middlewares/authenticate.js';
import { validate } from '../../middlewares/validate.js';
import { parametrosId } from '../../utils/parametros.js';
import { esquemaCatalogo } from './esquemas.js';
import * as controlador from './controlador.js';

const rutas = Router();

rutas.get('/categorias', controlador.listarCategorias);
rutas.get('/cursos', validate({ query: esquemaCatalogo }), controlador.listarCatalogo);
rutas.get('/cursos/:id', optionalAuth, validate({ params: parametrosId }), controlador.verDetalle);

export default rutas;
