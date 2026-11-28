import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../hooks/useAuth.js';
import { inicioPorRol } from '../utilidades/inicioPorRol.js';

export default function RutaSoloInvitados() {
  const { usuario, estaAutenticado } = useAuth();
  const ubicacion = useLocation();

  if (estaAutenticado) {
    return <Navigate to={ubicacion.state?.desde ?? inicioPorRol(usuario?.rol)} replace />;
  }
  return <Outlet />;
}
