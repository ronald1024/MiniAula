import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate.js';
import { validate } from '../../middlewares/validate.js';
import { esquemaActualizarPerfil } from './esquemas.js';
import * as controlador from './controlador.js';

const rutas = Router();

rutas.get('/users/me', authenticate, controlador.verPerfil);
rutas.put('/users/me', authenticate, validate({ body: esquemaActualizarPerfil }), controlador.editarPerfil);

export default rutas;
