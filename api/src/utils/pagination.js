import { z } from 'zod';

// Campos de paginación para incluir en el esquema de query de cualquier listado:
//   const listarSchema = z.object({ ...paginationShape, q: z.string().max(100).optional() });
export const paginationShape = {
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(9),
};

// Convierte page/limit a lo que necesita Sequelize (findAndCountAll)
export function toLimitOffset({ page, limit }) {
  return { limit, offset: (page - 1) * limit };
}

export function buildMeta({ page, limit, total }) {
  return { page, limit, total, totalPaginas: Math.ceil(total / limit) };
}
