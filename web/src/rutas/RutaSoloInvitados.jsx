import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../hooks/useAuth.js';
import { inicioPorRol } from '../utilidades/inicioPorRol.js';

export default function RutaSoloInvitados() {
  const { usuario, estaAutenticado } = useAuth();

  if (estaAutenticado) {
    return <Navigate to={inicioPorRol(usuario?.rol)} replace />;
  }
  return <Outlet />;
}
