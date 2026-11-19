import { z } from 'zod';
import { roles } from '../../constants/enums.js';
import { campoEmail, campoNombre, campoPassword } from '../usuarios/esquemas.js';

export const esquemaRegistro = z.object({
  nombre: campoNombre,
  email: campoEmail,
  password: campoPassword,
  rol: z.enum(Object.values(roles), { error: 'El rol debe ser estudiante o instructor' }),
});

export const esquemaLogin = z.object({
  email: campoEmail,
  password: z.string({ error: 'La contraseña es obligatoria' }).min(1, 'La contraseña es obligatoria'),
});
