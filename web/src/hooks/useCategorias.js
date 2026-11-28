import { useCallback } from 'react';
import { listarCategorias } from '../servicios/cursos.js';
import { useFetch } from './useFetch.js';

export function useCategorias() {
  const { datos, recargar } = useFetch(listarCategorias);
  const categorias = datos ?? [];

  const nombreCategoria = useCallback(
    (valor) => datos?.find((categoria) => categoria.valor === valor)?.etiqueta ?? valor,
    [datos],
  );

  return { categorias, nombreCategoria, recargarCategorias: recargar };
}
