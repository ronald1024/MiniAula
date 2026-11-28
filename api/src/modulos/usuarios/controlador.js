import * as servicio from './servicio.js';

export async function verPerfil(req, res) {
  const usuario = await servicio.obtenerPerfil(req.user.id);
  res.json({ data: usuario });
}

export async function editarPerfil(req, res) {
  const usuario = await servicio.actualizarPerfil(req.user.id, req.validated.body);
  res.json({ data: usuario });
}
