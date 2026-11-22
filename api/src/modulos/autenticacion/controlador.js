import * as servicio from './servicio.js';

export async function registrar(req, res) {
  const sesion = await servicio.registrar(req.validated.body);
  res.status(201).json({ data: sesion });
}

export async function iniciarSesion(req, res) {
  const sesion = await servicio.iniciarSesion(req.validated.body);
  res.json({ data: sesion });
}
