import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../../hooks/useAuth.js';
import { esquemaRegistro } from '../../esquemas/autenticacion.js';
import { mostrarErroresApi } from '../../utilidades/erroresApi.js';
import { inicioPorRol } from '../../utilidades/inicioPorRol.js';
import Alerta from '../../componentes/ui/Alerta.jsx';
import Boton from '../../componentes/ui/Boton.jsx';
import Campo from '../../componentes/ui/Campo.jsx';
import Tarjeta from '../../componentes/ui/Tarjeta.jsx';

const opcionesRol = [
  { valor: 'estudiante', titulo: 'Estudiante', descripcion: 'Quiero tomar cursos' },
  { valor: 'instructor', titulo: 'Instructor', descripcion: 'Quiero crear cursos' },
];

function SelectorRol({ error, registro }) {
  return (
    <fieldset className="space-y-1">
      <legend className="block text-sm font-medium text-slate-700">Rol</legend>
      <div className="grid grid-cols-2 gap-3">
        {opcionesRol.map((opcion) => (
          <label
            key={opcion.valor}
            className="flex cursor-pointer flex-col rounded-lg border border-slate-300 p-3 text-sm has-checked:border-primario-600 has-checked:bg-primario-50"
          >
            <input type="radio" value={opcion.valor} className="sr-only" {...registro} />
            <span className="font-semibold text-slate-800">{opcion.titulo}</span>
            <span className="text-xs text-slate-500">{opcion.descripcion}</span>
          </label>
        ))}
      </div>
      {error && <p className="text-xs text-peligro-700">{error.message}</p>}
    </fieldset>
  );
}

export default function Registro() {
  const { registrarse } = useAuth();
  const navegar = useNavigate();
  const [errorGeneral, setErrorGeneral] = useState(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquemaRegistro), defaultValues: { rol: 'estudiante' } });

  async function enviar({ nombre, email, password, rol }) {
    setErrorGeneral(null);
    try {
      const usuario = await registrarse({ nombre, email, password, rol });
      navegar(inicioPorRol(usuario.rol), { replace: true });
    } catch (error) {
      setErrorGeneral(mostrarErroresApi(error, setError, { EMAIL_EN_USO: 'email' }));
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <Tarjeta>
        <h1 className="text-2xl font-bold text-slate-900">Crear cuenta</h1>
        <p className="mt-1 text-sm text-slate-500">Regístrate para empezar a aprender o a enseñar.</p>
        <form onSubmit={handleSubmit(enviar)} noValidate className="mt-6 space-y-4">
          <Alerta>{errorGeneral}</Alerta>
          <Campo id="nombre" etiqueta="Nombre" autoComplete="name" error={errors.nombre} {...register('nombre')} />
          <Campo id="email" etiqueta="Email" type="email" autoComplete="email" error={errors.email} {...register('email')} />
          <Campo
            id="password"
            etiqueta="Contraseña"
            type="password"
            autoComplete="new-password"
            ayuda="Mínimo 8 caracteres, con al menos una letra y un número."
            error={errors.password}
            {...register('password')}
          />
          <Campo
            id="confirmarPassword"
            etiqueta="Repite la contraseña"
            type="password"
            autoComplete="new-password"
            error={errors.confirmarPassword}
            {...register('confirmarPassword')}
          />
          <SelectorRol error={errors.rol} registro={register('rol')} />
          <Boton type="submit" cargando={isSubmitting} className="w-full">
            Crear cuenta
          </Boton>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="font-semibold text-primario-700 hover:underline">
            Inicia sesión
          </Link>
        </p>
      </Tarjeta>
    </div>
  );
}
