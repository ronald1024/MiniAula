import { Router } from 'express';
import { validate } from '../../middlewares/validate.js';
import { loginLimiter } from '../../middlewares/rateLimiter.js';
import { esquemaLogin, esquemaRegistro } from './esquemas.js';
import * as controlador from './controlador.js';

const rutas = Router();

rutas.post('/auth/register', validate({ body: esquemaRegistro }), controlador.registrar);
rutas.post('/auth/login', loginLimiter, validate({ body: esquemaLogin }), controlador.iniciarSesion);

export default rutas;
