import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../../hooks/useAuth.js';
import { esquemaLogin } from '../../esquemas/autenticacion.js';
import { mostrarErroresApi } from '../../utilidades/erroresApi.js';
import { inicioPorRol } from '../../utilidades/inicioPorRol.js';
import Alerta from '../../componentes/ui/Alerta.jsx';
import Boton from '../../componentes/ui/Boton.jsx';
import Campo from '../../componentes/ui/Campo.jsx';
import Tarjeta from '../../componentes/ui/Tarjeta.jsx';

export default function Login() {
  const { iniciarSesion } = useAuth();
  const navegar = useNavigate();
  const ubicacion = useLocation();
  const [errorGeneral, setErrorGeneral] = useState(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquemaLogin) });

  async function enviar(datos) {
    setErrorGeneral(null);
    try {
      const usuario = await iniciarSesion(datos);
      navegar(ubicacion.state?.desde ?? inicioPorRol(usuario.rol), { replace: true });
    } catch (error) {
      setErrorGeneral(mostrarErroresApi(error, setError));
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <Tarjeta>
        <h1 className="text-2xl font-bold text-slate-900">Iniciar sesión</h1>
        <p className="mt-1 text-sm text-slate-500">Entra con tu email y contraseña.</p>
        <form onSubmit={handleSubmit(enviar)} noValidate className="mt-6 space-y-4">
          <Alerta>{errorGeneral}</Alerta>
          <Campo id="email" etiqueta="Email" type="email" autoComplete="email" error={errors.email} {...register('email')} />
          <Campo
            id="password"
            etiqueta="Contraseña"
            type="password"
            autoComplete="current-password"
            error={errors.password}
            {...register('password')}
          />
          <Boton type="submit" cargando={isSubmitting} className="w-full">
            Entrar
          </Boton>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="font-semibold text-primario-700 hover:underline">
            Regístrate
          </Link>
        </p>
      </Tarjeta>
    </div>
  );
}
