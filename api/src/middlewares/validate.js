import { AppError } from '../utils/AppError.js';

// Valida body, params y query con esquemas de Zod antes de llegar al controlador (RT-B04).
// Uso en una ruta:
//   router.post('/cursos', authenticate, authorize('instructor'), validate({ body: crearCursoSchema }), controller.crear);
//
// Los datos ya validados (y convertidos, por ejemplo "5" → 5) quedan en req.validated.body,
// req.validated.params y req.validated.query. En Express 5 req.query es de solo lectura,
// por eso no se sobrescribe.
export const validate = (schemas) => (req, res, next) => {
  const details = [];
  req.validated = req.validated ?? {};

  for (const parte of ['params', 'query', 'body']) {
    const schema = schemas[parte];
    if (!schema) continue;

    const result = schema.safeParse(req[parte] ?? {});
    if (result.success) {
      req.validated[parte] = result.data;
    } else {
      for (const issue of result.error.issues) {
        details.push({ campo: issue.path.join('.') || parte, mensaje: issue.message });
      }
    }
  }

  if (details.length > 0) {
    return next(AppError.badRequest('VALIDATION_ERROR', 'Datos inválidos', details));
  }
  next();
};
