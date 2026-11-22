import { useCallback, useEffect, useMemo, useState } from 'react';
import { ContextoAutenticacion } from './contextoAutenticacion.js';
import { registrarCierreDeSesion } from '../servicios/http.js';
import * as servicioAutenticacion from '../servicios/autenticacion.js';
import { obtenerPerfil } from '../servicios/usuarios.js';
import { borrarSesion, guardarSesion, leerSesion } from '../utilidades/sesionGuardada.js';

export function ProveedorAutenticacion({ children }) {
  const [sesion, setSesion] = useState(leerSesion);

  const guardar = useCallback((nuevaSesion) => {
    guardarSesion(nuevaSesion);
    setSesion(nuevaSesion);
  }, []);

  const cerrarSesion = useCallback(() => {
    borrarSesion();
    setSesion(null);
  }, []);

  const iniciarSesion = useCallback(
    async (credenciales) => {
      const nuevaSesion = await servicioAutenticacion.iniciarSesion(credenciales);
      guardar(nuevaSesion);
      return nuevaSesion.usuario;
    },
    [guardar],
  );

  const registrarse = useCallback(
    async (datos) => {
      const nuevaSesion = await servicioAutenticacion.registrarse(datos);
      guardar(nuevaSesion);
      return nuevaSesion.usuario;
    },
    [guardar],
  );

  const actualizarUsuario = useCallback((usuario) => {
    setSesion((actual) => {
      if (!actual) return actual;
      const nuevaSesion = { ...actual, usuario };
      guardarSesion(nuevaSesion);
      return nuevaSesion;
    });
  }, []);

  useEffect(() => {
    registrarCierreDeSesion(cerrarSesion);
  }, [cerrarSesion]);

  const token = sesion?.token;

  useEffect(() => {
    if (!token) return;
    obtenerPerfil()
      .then(actualizarUsuario)
      .catch(() => {});
  }, [token, actualizarUsuario]);

  const valor = useMemo(
    () => ({
      usuario: sesion?.usuario ?? null,
      estaAutenticado: Boolean(sesion?.token),
      iniciarSesion,
      registrarse,
      cerrarSesion,
      actualizarUsuario,
    }),
    [sesion, iniciarSesion, registrarse, cerrarSesion, actualizarUsuario],
  );

  return <ContextoAutenticacion.Provider value={valor}>{children}</ContextoAutenticacion.Provider>;
}
