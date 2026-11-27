import { Router } from 'express';
import * as controlador from './controlador.js';

const rutas = Router();

rutas.get('/categorias', controlador.listarCategorias);

export default rutas;
