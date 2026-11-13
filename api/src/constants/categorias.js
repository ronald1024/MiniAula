// Única lista de categorías: la usan la validación de cursos y GET /categorias.
export const CATEGORIAS = [
  { valor: 'programacion', etiqueta: 'Programación' },
  { valor: 'diseno', etiqueta: 'Diseño' },
  { valor: 'idiomas', etiqueta: 'Idiomas' },
  { valor: 'datos', etiqueta: 'Datos' },
  { valor: 'negocios', etiqueta: 'Negocios' },
];

export const VALORES_CATEGORIA = CATEGORIAS.map((categoria) => categoria.valor);
