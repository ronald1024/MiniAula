import { z } from 'zod';

export const parametrosId = z.object({
  id: z.coerce.number().int().positive(),
});

export function leerId(req) {
  return Number(req.validated?.params?.id ?? req.params.id);
}
