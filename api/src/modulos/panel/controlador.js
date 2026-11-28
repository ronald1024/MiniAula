import * as servicio from './servicio.js';

export async function verResumen(req, res) {
  const resumen = await servicio.obtenerResumen(req.curso);
  res.json({ data: resumen });
}
