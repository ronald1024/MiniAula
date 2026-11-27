import { Router } from 'express';
import { roles } from '../../constants/enums.js';
import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { esDuenoDeLaLeccion, esDuenoDelCurso } from '../../middlewares/esDueno.js';
import { validate } from '../../middlewares/validate.js';
import { parametrosId } from '../../utils/parametros.js';
import { esquemaCrearLeccion, esquemaOrden, esquemasEditarLeccion } from './esquemas.js';
import * as controlador from './controlador.js';

const rutas = Router();

const soloInstructor = [authenticate, authorize(roles.instructor)];

function validarSegunTipo(req, res, next) {
  return validate({ body: esquemasEditarLeccion[req.leccion.tipo] })(req, res, next);
}

rutas.post(
  '/cursos/:id/lecciones',
  ...soloInstructor,
  validate({ params: parametrosId, body: esquemaCrearLeccion }),
  esDuenoDelCurso,
  controlador.crear,
);
rutas.patch(
  '/cursos/:id/lecciones/orden',
  ...soloInstructor,
  validate({ params: parametrosId, body: esquemaOrden }),
  esDuenoDelCurso,
  controlador.reordenar,
);
rutas.put('/lecciones/:id', ...soloInstructor, validate({ params: parametrosId }), esDuenoDeLaLeccion, validarSegunTipo, controlador.editar);
rutas.delete('/lecciones/:id', ...soloInstructor, validate({ params: parametrosId }), esDuenoDeLaLeccion, controlador.eliminar);

export default rutas;
