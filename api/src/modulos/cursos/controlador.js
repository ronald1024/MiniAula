import { categorias } from '../../constants/categorias.js';

export function listarCategorias(req, res) {
  res.json({ data: categorias });
}
