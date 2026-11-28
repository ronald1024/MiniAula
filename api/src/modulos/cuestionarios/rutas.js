import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validate } from '../../middlewares/validate.js';
import { estaInscritoEnLaLeccion } from '../../middlewares/estaInscrito.js';
import { esDuenoDeLaLeccion, esDuenoDeLaPregunta } from '../../middlewares/esDueno.js';
import { roles } from '../../constants/enums.js';
import { parametrosId } from '../../utils/parametros.js';
import { esquemaIntento, esquemaPregunta } from './esquemas.js';
import * as controlador from './controlador.js';

const rutas = Router();

const soloEstudiante = [authenticate, authorize(roles.estudiante)];
const soloInstructor = [authenticate, authorize(roles.instructor)];
const conId = validate({ params: parametrosId });
const conPregunta = validate({ params: parametrosId, body: esquemaPregunta });

rutas.post(
  '/lecciones/:id/intentos',
  ...soloEstudiante,
  validate({ params: parametrosId, body: esquemaIntento }),
  estaInscritoEnLaLeccion,
  controlador.rendirIntento,
);

rutas.get('/instructor/lecciones/:id/preguntas', ...soloInstructor, conId, esDuenoDeLaLeccion, controlador.listarPreguntas);
rutas.post('/lecciones/:id/preguntas', ...soloInstructor, conPregunta, esDuenoDeLaLeccion, controlador.crearPregunta);
rutas.put('/preguntas/:id', ...soloInstructor, conPregunta, esDuenoDeLaPregunta, controlador.editarPregunta);
rutas.delete('/preguntas/:id', ...soloInstructor, conId, esDuenoDeLaPregunta, controlador.eliminarPregunta);

export default rutas;
