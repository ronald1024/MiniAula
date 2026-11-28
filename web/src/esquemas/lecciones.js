import { z } from 'zod';

const urlWeb = /^https?:\/\/\S+$/i;

function validarSegunTipo(datos, contexto) {
  if (datos.tipo === 'contenido' && !datos.contenido && !datos.videoUrl) {
    contexto.addIssue({ code: 'custom', path: ['contenido'], message: 'Escribe un contenido o agrega un video' });
  }
  const nota = Number(datos.notaMinima);
  const notaValida = datos.notaMinima.trim() !== '' && Number.isInteger(nota) && nota >= 1 && nota <= 100;
  if (datos.tipo === 'cuestionario' && !notaValida) {
    contexto.addIssue({ code: 'custom', path: ['notaMinima'], message: 'La nota mínima debe ser un número entero de 1 a 100' });
  }
}

export const esquemaLeccion = z
  .object({
    tipo: z.enum(['contenido', 'cuestionario'], { error: 'Elige el tipo de lección' }),
    titulo: z
      .string()
      .trim()
      .min(3, 'El título debe tener al menos 3 caracteres')
      .max(150, 'El título puede tener hasta 150 caracteres'),
    contenido: z.string().trim().max(20000, 'El contenido puede tener hasta 20000 caracteres'),
    videoUrl: z
      .string()
      .trim()
      .max(500, 'La URL del video puede tener hasta 500 caracteres')
      .refine((valor) => valor === '' || urlWeb.test(valor), 'El video debe ser una URL que empiece con http o https'),
    notaMinima: z.string(),
  })
  .superRefine(validarSegunTipo);

export function aDatosApi({ tipo, titulo, contenido, videoUrl, notaMinima }) {
  if (tipo === 'cuestionario') return { titulo, notaMinima: Number(notaMinima) };
  return { titulo, ...(contenido && { contenido }), ...(videoUrl && { videoUrl }) };
}

export function valoresDeLeccion(leccion) {
  return {
    tipo: leccion?.tipo ?? 'contenido',
    titulo: leccion?.titulo ?? '',
    contenido: leccion?.contenido ?? '',
    videoUrl: leccion?.videoUrl ?? '',
    notaMinima: leccion?.notaMinima ? String(leccion.notaMinima) : '70',
  };
}
