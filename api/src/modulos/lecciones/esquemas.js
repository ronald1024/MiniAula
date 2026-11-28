import { z } from 'zod';
import { tiposLeccion } from '../../constants/enums.js';

function rechazarCamposExtra(issue) {
  if (issue.code === 'unrecognized_keys') return `Campo no permitido: ${issue.keys.join(', ')}`;
  return undefined;
}

const campoTitulo = z
  .string({ error: 'El título es obligatorio' })
  .trim()
  .min(3, 'El título debe tener al menos 3 caracteres')
  .max(150, 'El título puede tener hasta 150 caracteres');

const campoContenido = z
  .string({ error: 'El contenido debe ser texto' })
  .trim()
  .max(20000, 'El contenido puede tener hasta 20000 caracteres')
  .optional();

const campoVideo = z
  .url({ protocol: /^https?$/, error: 'El video debe ser una URL que empiece con http o https' })
  .max(500, 'La URL del video puede tener hasta 500 caracteres')
  .optional();

const campoNotaMinima = z
  .number({ error: (issue) => (issue.input === undefined ? 'La nota mínima es obligatoria' : 'La nota mínima debe ser un número') })
  .int('La nota mínima debe ser un número entero')
  .min(1, 'La nota mínima debe ser al menos 1')
  .max(100, 'La nota mínima puede ser hasta 100');

const formaContenido = { titulo: campoTitulo, contenido: campoContenido, videoUrl: campoVideo };
const formaCuestionario = { titulo: campoTitulo, notaMinima: campoNotaMinima };

const exigirContenidoOVideo = [
  (datos) => Boolean(datos.contenido || datos.videoUrl),
  { message: 'Escribe un contenido o agrega un video', path: ['contenido'] },
];

function esquemaContenido(extra = {}) {
  return z.strictObject({ ...extra, ...formaContenido }, { error: rechazarCamposExtra }).refine(...exigirContenidoOVideo);
}

function esquemaCuestionario(extra = {}) {
  return z.strictObject({ ...extra, ...formaCuestionario }, { error: rechazarCamposExtra });
}

export const esquemaCrearLeccion = z.discriminatedUnion(
  'tipo',
  [
    esquemaContenido({ tipo: z.literal(tiposLeccion.contenido) }),
    esquemaCuestionario({ tipo: z.literal(tiposLeccion.cuestionario) }),
  ],
  { error: 'El tipo debe ser contenido o cuestionario' },
);

export const esquemasEditarLeccion = {
  [tiposLeccion.contenido]: esquemaContenido(),
  [tiposLeccion.cuestionario]: esquemaCuestionario(),
};

export const esquemaOrden = z.strictObject(
  {
    leccionIds: z
      .array(z.number({ error: 'Cada ID debe ser un número' }).int('Cada ID debe ser un entero').positive('Cada ID debe ser positivo'), {
        error: 'Envía la lista leccionIds',
      })
      .min(1, 'La lista no puede estar vacía'),
  },
  { error: rechazarCamposExtra },
);
