import { z } from 'zod';
import { valoresCategoria } from '../../constants/categorias.js';
import { paginationShape } from '../../utils/pagination.js';

export const esquemaCatalogo = z.object({
  q: z.string().trim().max(100, 'La búsqueda puede tener hasta 100 caracteres').optional(),
  categoria: z.enum(valoresCategoria, { error: 'La categoría no existe' }).optional(),
  ...paginationShape,
});
