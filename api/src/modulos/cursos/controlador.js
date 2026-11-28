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

export async function crear(req, res) {
  const curso = await servicio.crearCurso(req.user.id, req.validated.body);
  res.status(201).json({ data: curso });
}

export async function editar(req, res) {
  const curso = await servicio.editarCurso(req.curso, req.validated.body);
  res.json({ data: curso });
}

export async function eliminar(req, res) {
  await servicio.eliminarCurso(req.curso);
  res.status(204).end();
}

export async function cambiarEstado(req, res) {
  const curso = await servicio.cambiarEstado(req.curso, req.validated.body.estado);
  res.json({ data: curso });
}

export async function listarDelInstructor(req, res) {
  const cursos = await servicio.listarDelInstructor(req.user.id);
  res.json({ data: cursos });
}

export async function verParaEditor(req, res) {
  const curso = await servicio.obtenerParaEditor(req.curso.id);
  res.json({ data: curso });
}
