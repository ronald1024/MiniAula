import { z } from 'zod';

export const minimoOpciones = 2;
export const maximoOpciones = 6;

export const esquemaPregunta = z
  .object({
    enunciado: z
      .string()
      .trim()
      .min(5, 'El enunciado debe tener al menos 5 caracteres')
      .max(500, 'El enunciado puede tener hasta 500 caracteres'),
    opciones: z
      .array(
        z.object({
          texto: z.string().trim().min(1, 'Escribe la opción').max(200, 'Cada opción puede tener hasta 200 caracteres'),
        }),
      )
      .min(minimoOpciones, `Debe haber al menos ${minimoOpciones} opciones`)
      .max(maximoOpciones, `Puede haber hasta ${maximoOpciones} opciones`),
    indiceCorrecto: z
      .string({ error: 'Marca la opción correcta' })
      .min(1, 'Marca la opción correcta')
      .transform(Number),
  })
  .refine((datos) => new Set(datos.opciones.map((opcion) => opcion.texto.trim())).size === datos.opciones.length, {
    message: 'Las opciones no se pueden repetir',
    path: ['opciones', 'root'],
  })
  .refine((datos) => datos.indiceCorrecto < datos.opciones.length, {
    message: 'Marca la opción correcta',
    path: ['indiceCorrecto'],
  });

export function aFormulario(pregunta) {
  if (!pregunta) return { enunciado: '', opciones: [{ texto: '' }, { texto: '' }], indiceCorrecto: '' };
  return {
    enunciado: pregunta.enunciado,
    opciones: pregunta.opciones.map((texto) => ({ texto })),
    indiceCorrecto: String(pregunta.indiceCorrecto),
  };
}

export function aPregunta({ enunciado, opciones, indiceCorrecto }) {
  return { enunciado, opciones: opciones.map((opcion) => opcion.texto), indiceCorrecto };
}
