import { z } from 'zod';

const campoNombre = z
  .string()
  .trim()
  .min(2, 'El nombre debe tener al menos 2 caracteres')
  .max(100, 'El nombre puede tener hasta 100 caracteres');

const campoEmail = z
  .string()
  .trim()
  .min(1, 'El email es obligatorio')
  .pipe(z.email('Email inválido').max(150, 'El email puede tener hasta 150 caracteres'));

const campoPassword = z
  .string()
  .min(8, 'La contraseña debe tener al menos 8 caracteres')
  .max(72, 'La contraseña puede tener hasta 72 caracteres')
  .regex(/[A-Za-z]/, 'La contraseña debe tener al menos una letra')
  .regex(/\d/, 'La contraseña debe tener al menos un número');

export const esquemaLogin = z.object({
  email: campoEmail,
  password: z.string().min(1, 'La contraseña es obligatoria'),
});

export const esquemaRegistro = z
  .object({
    nombre: campoNombre,
    email: campoEmail,
    password: campoPassword,
    confirmarPassword: z.string(),
    rol: z.enum(['estudiante', 'instructor'], { error: 'Elige un rol' }),
  })
  .refine((datos) => datos.password === datos.confirmarPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmarPassword'],
  });

export const esquemaDatosPerfil = z.object({
  nombre: campoNombre,
  email: campoEmail,
});

export const esquemaCambioPassword = z
  .object({
    passwordActual: z.string().min(1, 'Ingresa tu contraseña actual'),
    passwordNueva: campoPassword,
    confirmarPassword: z.string(),
  })
  .refine((datos) => datos.passwordNueva === datos.confirmarPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmarPassword'],
  });
