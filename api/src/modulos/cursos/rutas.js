import { Router } from 'express';
import { roles } from '../../constants/enums.js';
import { authenticate, optionalAuth } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { esDuenoDelCurso } from '../../middlewares/esDueno.js';
import { validate } from '../../middlewares/validate.js';
import { parametrosId } from '../../utils/parametros.js';
import { esquemaCatalogo, esquemaCurso, esquemaEstado } from './esquemas.js';
import * as controlador from './controlador.js';

const rutas = Router();

const soloInstructor = [authenticate, authorize(roles.instructor)];

function soloDueno(esquemas = {}) {
  return [...soloInstructor, validate({ params: parametrosId, ...esquemas }), esDuenoDelCurso];
}

rutas.get('/categorias', controlador.listarCategorias);
rutas.get('/cursos', validate({ query: esquemaCatalogo }), controlador.listarCatalogo);
rutas.get('/cursos/:id', optionalAuth, validate({ params: parametrosId }), controlador.verDetalle);
rutas.post('/cursos', ...soloInstructor, validate({ body: esquemaCurso }), controlador.crear);
rutas.put('/cursos/:id', ...soloDueno({ body: esquemaCurso }), controlador.editar);
rutas.delete('/cursos/:id', ...soloDueno(), controlador.eliminar);
rutas.patch('/cursos/:id/estado', ...soloDueno({ body: esquemaEstado }), controlador.cambiarEstado);
rutas.get('/instructor/cursos', ...soloInstructor, controlador.listarDelInstructor);
rutas.get('/instructor/cursos/:id', ...soloDueno(), controlador.verParaEditor);

export default rutas;
