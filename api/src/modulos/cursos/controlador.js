import { categorias } from '../../constants/categorias.js';
import * as servicio from './servicio.js';

export function listarCategorias(req, res) {
  res.json({ data: categorias });
}

export async function listarCatalogo(req, res) {
  const { cursos, meta } = await servicio.listarCatalogo(req.validated.query);
  res.json({ data: cursos, meta });
}

export async function verDetalle(req, res) {
  const curso = await servicio.obtenerDetalle(req.validated.params.id, req.user);
  res.json({ data: curso });
}
