import * as servicio from './servicio.js';

export async function rendirIntento(req, res) {
  const resultado = await servicio.rendirIntento(req.inscripcion, req.leccion, req.validated.body.respuestas);
  res.status(201).json({ data: resultado });
}

export async function listarPreguntas(req, res) {
  const preguntas = await servicio.listarPreguntas(req.leccion);
  res.json({ data: preguntas });
}

export async function crearPregunta(req, res) {
  const pregunta = await servicio.crearPregunta(req.leccion, req.validated.body);
  res.status(201).json({ data: pregunta });
}

export async function editarPregunta(req, res) {
  const pregunta = await servicio.editarPregunta(req.pregunta, req.validated.body);
  res.json({ data: pregunta });
}

export async function eliminarPregunta(req, res) {
  await servicio.eliminarPregunta(req.pregunta, req.curso);
  res.status(204).end();
}
