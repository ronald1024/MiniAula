import { useCallback, useEffect, useRef, useState } from 'react';

export function useFetch(cargar, dependencias = []) {
  const cargarActual = useRef(cargar);
  const [version, setVersion] = useState(0);
  const [resultado, setResultado] = useState({ clave: null, datos: null, error: null });
  const clave = JSON.stringify([...dependencias, version]);

  useEffect(() => {
    cargarActual.current = cargar;
  });

  useEffect(() => {
    let activo = true;
    cargarActual
      .current()
      .then((datos) => activo && setResultado({ clave, datos, error: null }))
      .catch((error) => activo && setResultado({ clave, datos: null, error }));
    return () => {
      activo = false;
    };
  }, [clave]);

  const recargar = useCallback(() => setVersion((anterior) => anterior + 1), []);
  const cargando = resultado.clave !== clave;

  return {
    datos: resultado.datos,
    error: cargando ? null : resultado.error,
    cargando,
    recargar,
  };
}
