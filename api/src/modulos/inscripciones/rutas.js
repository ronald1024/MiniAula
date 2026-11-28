import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validate } from '../../middlewares/validate.js';
import { estaInscritoEnElCurso, estaInscritoEnLaLeccion } from '../../middlewares/estaInscrito.js';
import { roles } from '../../constants/enums.js';
import { parametrosId } from '../../utils/parametros.js';
import * as controlador from './controlador.js';

const rutas = Router();

const soloEstudiante = [authenticate, authorize(roles.estudiante)];
const conId = validate({ params: parametrosId });

rutas.post('/cursos/:id/inscripcion', ...soloEstudiante, conId, controlador.inscribirse);
rutas.get('/inscripciones/mias', ...soloEstudiante, controlador.listarMias);
rutas.get('/cursos/:id/progreso', ...soloEstudiante, conId, estaInscritoEnElCurso, controlador.verProgreso);
rutas.get('/lecciones/:id', ...soloEstudiante, conId, estaInscritoEnLaLeccion, controlador.verLeccion);
rutas.post('/lecciones/:id/completar', ...soloEstudiante, conId, estaInscritoEnLaLeccion, controlador.completarLeccion);

export default rutas;
