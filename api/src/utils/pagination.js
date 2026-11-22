import { z } from 'zod';

export const paginationShape = {
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(9),
};

export function toLimitOffset({ page, limit }) {
  return { limit, offset: (page - 1) * limit };
}

export function buildMeta({ page, limit, total }) {
  return { page, limit, total, totalPaginas: Math.ceil(total / limit) };
}
