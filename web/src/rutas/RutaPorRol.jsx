import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../hooks/useAuth.js';
import { inicioPorRol } from '../utilidades/inicioPorRol.js';

export default function RutaPorRol({ rol }) {
  const { usuario } = useAuth();

  if (usuario?.rol !== rol) {
    return <Navigate to={inicioPorRol(usuario?.rol)} replace />;
  }
  return <Outlet />;
}
