// Valores fijos del modelo de datos (docs/contrato-api.md, sección 2)
export const ROLES = Object.freeze({ ESTUDIANTE: 'estudiante', INSTRUCTOR: 'instructor' });

export const NIVELES = Object.freeze(['basico', 'intermedio', 'avanzado']);

export const ESTADOS_CURSO = Object.freeze({
  BORRADOR: 'borrador',
  PUBLICADO: 'publicado',
  ARCHIVADO: 'archivado',
});

export const TIPOS_LECCION = Object.freeze({ CONTENIDO: 'contenido', CUESTIONARIO: 'cuestionario' });

// RN-03
export const MAX_INTENTOS = 3;
