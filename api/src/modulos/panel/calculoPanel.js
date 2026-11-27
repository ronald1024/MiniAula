function promedioEntero(valores) {
  if (valores.length === 0) return null;
  const suma = valores.reduce((total, valor) => total + valor, 0);
  return Math.round(suma / valores.length);
}

function leccionesCompletadas(inscripcion) {
  return new Set(inscripcion.progresos.filter((progreso) => progreso.completada).map((progreso) => progreso.leccionId));
}

function recorrerInscripcion(lecciones, completadas, contadores) {
  let anterioresCompletadas = true;
  for (const leccion of lecciones) {
    if (!anterioresCompletadas) return;
    const contador = contadores.get(leccion.id);
    contador.llegaron += 1;
    if (!completadas.has(leccion.id)) {
      contador.detenidos += 1;
      anterioresCompletadas = false;
    }
  }
}

function porcentajeAvance(lecciones, completadas) {
  if (lecciones.length === 0) return 0;
  const hechas = lecciones.filter((leccion) => completadas.has(leccion.id)).length;
  return Math.round((hechas / lecciones.length) * 100);
}

function buscarMayorCaida(filas) {
  const conDetenidos = filas.filter((fila) => fila.detenidos > 0);
  if (conDetenidos.length === 0) return null;
  const mayor = conDetenidos.reduce((elegida, fila) => (fila.detenidos > elegida.detenidos ? fila : elegida));
  return { leccionId: mayor.id, titulo: mayor.titulo, detenidos: mayor.detenidos };
}

function notasRendidas(inscripciones) {
  return inscripciones.flatMap((inscripcion) =>
    inscripcion.progresos.filter((progreso) => progreso.mejorNota !== null).map((progreso) => progreso.mejorNota),
  );
}

export function calcularResumen(lecciones, inscripciones) {
  const contadores = new Map(lecciones.map((leccion) => [leccion.id, { llegaron: 0, detenidos: 0 }]));
  const avances = inscripciones.map((inscripcion) => {
    const completadas = leccionesCompletadas(inscripcion);
    recorrerInscripcion(lecciones, completadas, contadores);
    return porcentajeAvance(lecciones, completadas);
  });
  const filas = lecciones.map(({ id, titulo, tipo, orden }) => ({ id, titulo, tipo, orden, ...contadores.get(id) }));

  return {
    inscritos: inscripciones.length,
    completaron: inscripciones.filter((inscripcion) => inscripcion.completado).length,
    progresoPromedio: promedioEntero(avances) ?? 0,
    notaPromedio: promedioEntero(notasRendidas(inscripciones)),
    lecciones: filas,
    mayorCaida: buscarMayorCaida(filas),
  };
}
