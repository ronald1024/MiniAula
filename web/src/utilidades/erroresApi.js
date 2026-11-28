export function mostrarErroresApi(error, setError, camposPorCodigo = {}) {
  const campoDelCodigo = camposPorCodigo[error.code];
  if (campoDelCodigo) {
    setError(campoDelCodigo, { type: 'servidor', message: error.message });
    return null;
  }

  if (error.code !== 'VALIDATION_ERROR' || !Array.isArray(error.details)) {
    return error.message;
  }

  const generales = [];
  for (const { campo, mensaje } of error.details) {
    if (campo === 'body') generales.push(mensaje);
    else setError(campo, { type: 'servidor', message: mensaje });
  }
  return generales.length > 0 ? generales.join('. ') : null;
}
