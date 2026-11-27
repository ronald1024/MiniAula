import { z } from 'zod';
import { valoresCategoria } from '../../constants/categorias.js';
import { estadosCurso, niveles } from '../../constants/enums.js';
import { paginationShape } from '../../utils/pagination.js';

export const esquemaCatalogo = z.object({
  q: z.string().trim().max(100, 'La búsqueda puede tener hasta 100 caracteres').optional(),
  categoria: z.enum(valoresCategoria, { error: 'La categoría no existe' }).optional(),
  ...paginationShape,
});

function rechazarCamposExtra(issue) {
  if (issue.code === 'unrecognized_keys') return `Campo no permitido: ${issue.keys.join(', ')}`;
  return undefined;
}

function opcionObligatoria(valores, faltante, invalida) {
  return z.enum(valores, { error: (issue) => (issue.input === undefined ? faltante : invalida) });
}

export const esquemaCurso = z.strictObject(
  {
    titulo: z
      .string({ error: 'El título es obligatorio' })
      .trim()
      .min(3, 'El título debe tener al menos 3 caracteres')
      .max(150, 'El título puede tener hasta 150 caracteres'),
    descripcion: z
      .string({ error: 'La descripción es obligatoria' })
      .trim()
      .min(10, 'La descripción debe tener al menos 10 caracteres')
      .max(2000, 'La descripción puede tener hasta 2000 caracteres'),
    categoria: opcionObligatoria(valoresCategoria, 'La categoría es obligatoria', 'La categoría no existe'),
    nivel: opcionObligatoria(niveles, 'El nivel es obligatorio', 'El nivel debe ser basico, intermedio o avanzado'),
    portadaUrl: z
      .url({ protocol: /^https?$/, error: 'La portada debe ser una URL que empiece con http o https' })
      .max(500, 'La URL de la portada puede tener hasta 500 caracteres')
      .nullable()
      .default(null),
  },
  { error: rechazarCamposExtra },
);

export const esquemaEstado = z.strictObject(
  {
    estado: opcionObligatoria(
      Object.values(estadosCurso),
      'El estado es obligatorio',
      'El estado debe ser borrador, publicado o archivado',
    ),
  },
  { error: rechazarCamposExtra },
);
