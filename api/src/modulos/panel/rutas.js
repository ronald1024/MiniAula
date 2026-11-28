import { Router } from 'express';
import { roles } from '../../constants/enums.js';
import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { esDuenoDelCurso } from '../../middlewares/esDueno.js';
import { validate } from '../../middlewares/validate.js';
import { parametrosId } from '../../utils/parametros.js';
import * as controlador from './controlador.js';

const rutas = Router();

rutas.get(
  '/instructor/cursos/:id/resumen',
  authenticate,
  authorize(roles.instructor),
  validate({ params: parametrosId }),
  esDuenoDelCurso,
  controlador.verResumen,
);

export default rutas;
