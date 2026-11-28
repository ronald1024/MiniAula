import { maximoIntentos, tiposLeccion } from '../../constants/enums.js';

export const estadosLeccion = Object.freeze({
  completada: 'completada',
  disponible: 'disponible',
  bloqueada: 'bloqueada',
  reprobada: 'reprobada',
});

export function ordenarLecciones(lecciones) {
  return [...lecciones].sort((primera, segunda) => primera.orden - segunda.orden || primera.id - segunda.id);
}

function estadoDeLeccion(leccion, progreso, desbloqueada) {
  if (progreso?.completada) return estadosLeccion.completada;
  if (!desbloqueada) return estadosLeccion.bloqueada;
  const sinIntentos = (progreso?.intentos ?? 0) >= maximoIntentos;
  if (leccion.tipo === tiposLeccion.cuestionario && sinIntentos) return estadosLeccion.reprobada;
  return estadosLeccion.disponible;
}

function calcularEstados(lecciones, progresos) {
  const progresoPorLeccion = new Map(progresos.map((progreso) => [progreso.leccionId, progreso]));
  let anterioresCompletadas = true;
  return ordenarLecciones(lecciones).map((leccion) => {
    const progreso = progresoPorLeccion.get(leccion.id) ?? null;
    const estado = estadoDeLeccion(leccion, progreso, anterioresCompletadas);
    anterioresCompletadas = anterioresCompletadas && estado === estadosLeccion.completada;
    return { leccion, progreso, estado };
  });
}

export function calcularProgreso(lecciones, progresos) {
  const estados = calcularEstados(lecciones, progresos);
  const total = estados.length;
  const completadas = estados.filter((item) => item.estado === estadosLeccion.completada).length;
  const actual = estados.find((item) => item.estado !== estadosLeccion.completada);
  return {
    estados,
    total,
    completadas,
    porcentaje: total > 0 ? Math.round((completadas / total) * 100) : 0,
    completado: total > 0 && completadas === total,
    leccionActualId: actual?.leccion.id ?? null,
  };
}

export function resumirProgreso({ completadas, total, porcentaje, completado }) {
  return { completadas, total, porcentaje, cursoCompletado: completado };
}

export function buscarEstado(progreso, leccionId) {
  return progreso.estados.find((item) => item.leccion.id === leccionId);
}
