import * as servicio from './servicio.js';

export async function inscribirse(req, res) {
  const inscripcion = await servicio.inscribirse(req.user.id, req.validated.params.id);
  res.status(201).json({ data: inscripcion });
}

export async function listarMias(req, res) {
  const inscripciones = await servicio.listarMisInscripciones(req.user.id);
  res.json({ data: inscripciones });
}

export async function verProgreso(req, res) {
  const progreso = await servicio.obtenerProgresoDelCurso(req.inscripcion, req.curso);
  res.json({ data: progreso });
}

export async function verLeccion(req, res) {
  const leccion = await servicio.verLeccion(req.inscripcion, req.leccion);
  res.json({ data: leccion });
}

export async function completarLeccion(req, res) {
  const resultado = await servicio.completarLeccion(req.inscripcion, req.leccion);
  res.json({ data: resultado });
}
