import * as servicio from './servicio.js';

export async function crear(req, res) {
  const leccion = await servicio.crearLeccion(req.curso.id, req.validated.body);
  res.status(201).json({ data: leccion });
}

export async function editar(req, res) {
  const leccion = await servicio.editarLeccion(req.leccion, req.validated.body);
  res.json({ data: leccion });
}

export async function eliminar(req, res) {
  await servicio.eliminarLeccion(req.leccion);
  res.status(204).end();
}

export async function reordenar(req, res) {
  const lecciones = await servicio.reordenarLecciones(req.curso.id, req.validated.body.leccionIds);
  res.json({ data: lecciones });
}
