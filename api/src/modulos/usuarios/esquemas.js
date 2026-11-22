import { z } from 'zod';

export const campoNombre = z
  .string({ error: 'El nombre es obligatorio' })
  .trim()
  .min(2, 'El nombre debe tener al menos 2 caracteres')
  .max(100, 'El nombre puede tener hasta 100 caracteres');

export const campoEmail = z
  .string({ error: 'El email es obligatorio' })
  .trim()
  .toLowerCase()
  .pipe(z.email('Email inválido').max(150, 'El email puede tener hasta 150 caracteres'));

export const campoPassword = z
  .string({ error: 'La contraseña es obligatoria' })
  .min(8, 'La contraseña debe tener al menos 8 caracteres')
  .max(72, 'La contraseña puede tener hasta 72 caracteres')
  .regex(/[A-Za-z]/, 'La contraseña debe tener al menos una letra')
  .regex(/\d/, 'La contraseña debe tener al menos un número');

export const esquemaActualizarPerfil = z
  .strictObject(
    {
      nombre: campoNombre.optional(),
      email: campoEmail.optional(),
      passwordActual: z.string().min(1, 'Ingresa tu contraseña actual').optional(),
      passwordNueva: campoPassword.optional(),
    },
    { error: (issue) => (issue.code === 'unrecognized_keys' ? `No se puede editar: ${issue.keys.join(', ')}` : undefined) },
  )
  .refine((datos) => Object.keys(datos).length > 0, { message: 'Envía al menos un campo para actualizar' })
  .refine((datos) => !datos.passwordNueva || datos.passwordActual, {
    message: 'Para cambiar la contraseña ingresa la contraseña actual',
    path: ['passwordActual'],
  });
