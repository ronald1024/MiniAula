import { AppError } from '../utils/AppError.js';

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
