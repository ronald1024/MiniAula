import { z } from 'zod';

const urlWeb = /^https?:\/\/\S+$/i;

export const esquemaCurso = z.object({
  titulo: z
    .string()
    .trim()
    .min(3, 'El título debe tener al menos 3 caracteres')
    .max(150, 'El título puede tener hasta 150 caracteres'),
  descripcion: z
    .string()
    .trim()
    .min(10, 'La descripción debe tener al menos 10 caracteres')
    .max(2000, 'La descripción puede tener hasta 2000 caracteres'),
  categoria: z.string().min(1, 'Elige una categoría'),
  nivel: z.enum(['basico', 'intermedio', 'avanzado'], { error: 'Elige un nivel' }),
  portadaUrl: z
    .string()
    .trim()
    .max(500, 'La URL de la portada puede tener hasta 500 caracteres')
    .refine((valor) => valor === '' || urlWeb.test(valor), 'La portada debe ser una URL que empiece con http o https')
    .transform((valor) => valor || null),
});
