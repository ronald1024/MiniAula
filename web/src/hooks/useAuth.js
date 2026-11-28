import { useContext } from 'react';
import { ContextoAutenticacion } from '../contexto/contextoAutenticacion.js';

export function useAuth() {
  const contexto = useContext(ContextoAutenticacion);
  if (!contexto) throw new Error('useAuth debe usarse dentro de ProveedorAutenticacion');
  return contexto;
}
