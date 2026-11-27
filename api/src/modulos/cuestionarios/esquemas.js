import { z } from 'zod';

const campoOpcion = z
  .string({ error: 'Cada opción debe ser un texto' })
  .trim()
  .min(1, 'Las opciones no pueden estar vacías')
  .max(200, 'Cada opción puede tener hasta 200 caracteres');

export const esquemaPregunta = z
  .object({
    enunciado: z
      .string({ error: 'El enunciado es obligatorio' })
      .trim()
      .min(5, 'El enunciado debe tener al menos 5 caracteres')
      .max(500, 'El enunciado puede tener hasta 500 caracteres'),
    opciones: z
      .array(campoOpcion, { error: 'Las opciones deben ser una lista' })
      .min(2, 'Debe haber al menos 2 opciones')
      .max(6, 'Puede haber hasta 6 opciones'),
    indiceCorrecto: z
      .number({ error: 'Indica cuál es la opción correcta' })
      .int('La opción correcta debe ser un número entero')
      .min(0, 'La opción correcta no existe'),
  })
  .refine((datos) => new Set(datos.opciones).size === datos.opciones.length, {
    message: 'Las opciones no se pueden repetir',
    path: ['opciones'],
  })
  .refine((datos) => datos.indiceCorrecto < datos.opciones.length, {
    message: 'La opción correcta no existe',
    path: ['indiceCorrecto'],
  });

export const esquemaIntento = z.object({
  respuestas: z
    .array(
      z.object({
        preguntaId: z.number({ error: 'preguntaId debe ser un número' }).int().positive(),
        indice: z.number({ error: 'indice debe ser un número' }).int().min(0),
      }),
      { error: 'respuestas debe ser una lista' },
    )
    .min(1, 'Envía al menos una respuesta'),
});
