import { Curso, Inscripcion, Leccion, Pregunta, Progreso, Usuario } from '../../modelos/index.js';

const atributosLeccion = ['id', 'titulo', 'tipo', 'orden'];

export function buscarCurso(id) {
  return Curso.findByPk(id);
}

export function buscarInscripcion(estudianteId, cursoId) {
  return Inscripcion.findOne({ where: { estudianteId, cursoId } });
}

export function crearInscripcion(estudianteId, cursoId) {
  return Inscripcion.create({ estudianteId, cursoId });
}

export function listarInscripcionesConProgreso(estudianteId) {
  return Inscripcion.findAll({
    where: { estudianteId },
    include: [
      {
        model: Curso,
        as: 'curso',
        attributes: ['id', 'titulo', 'categoria', 'portadaUrl', 'estado'],
        include: [
          { model: Usuario, as: 'instructor', attributes: ['id', 'nombre'] },
          { model: Leccion, as: 'lecciones', attributes: atributosLeccion },
        ],
      },
      { model: Progreso, as: 'progresos' },
    ],
    order: [['fechaInscripcion', 'DESC'], ['id', 'DESC']],
  });
}

export function listarLeccionesDelCurso(cursoId, transaccion = null) {
  return Leccion.findAll({ where: { cursoId }, attributes: atributosLeccion, transaction: transaccion });
}

export function listarProgresos(inscripcionId, transaccion = null) {
  return Progreso.findAll({ where: { inscripcionId }, transaction: transaccion });
}

export async function marcarCompletada(inscripcionId, leccionId, transaccion) {
  const [progreso] = await Progreso.findOrCreate({
    where: { inscripcionId, leccionId },
    defaults: { completada: true },
    transaction: transaccion,
  });
  if (!progreso.completada) await progreso.update({ completada: true }, { transaction: transaccion });
  return progreso;
}

export function listarPreguntasSinRespuesta(leccionId) {
  return Pregunta.findAll({
    where: { leccionId },
    attributes: ['id', 'enunciado', 'opciones'],
    order: [['id', 'ASC']],
  });
}

export function guardarCompletado(inscripcion, completado, transaccion) {
  if (inscripcion.completado === completado) return inscripcion;
  return inscripcion.update({ completado }, { transaction: transaccion });
}
