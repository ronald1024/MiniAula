import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '../hooks/useAuth.js';
import { actualizarPerfil } from '../servicios/usuarios.js';
import { esquemaCambioPassword, esquemaDatosPerfil } from '../esquemas/autenticacion.js';
import { mostrarErroresApi } from '../utilidades/erroresApi.js';
import Alerta from '../componentes/ui/Alerta.jsx';
import Boton from '../componentes/ui/Boton.jsx';
import Campo from '../componentes/ui/Campo.jsx';
import Tarjeta from '../componentes/ui/Tarjeta.jsx';

const nombresRol = { estudiante: 'Estudiante', instructor: 'Instructor' };

function useMensajes() {
  const [mensajes, setMensajes] = useState({ error: null, exito: null });
  return {
    mensajes,
    limpiar: () => setMensajes({ error: null, exito: null }),
    mostrarError: (error) => setMensajes({ error, exito: null }),
    mostrarExito: (exito) => setMensajes({ error: null, exito }),
  };
}

function FormularioDatos({ usuario, alGuardar }) {
  const { mensajes, limpiar, mostrarError, mostrarExito } = useMensajes();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(esquemaDatosPerfil),
    values: { nombre: usuario.nombre, email: usuario.email },
  });

  async function enviar(datos) {
    limpiar();
    try {
      alGuardar(await actualizarPerfil(datos));
      mostrarExito('Tus datos se guardaron.');
    } catch (error) {
      mostrarError(mostrarErroresApi(error, setError, { EMAIL_EN_USO: 'email' }));
    }
  }

  return (
    <Tarjeta>
      <h2 className="text-lg font-semibold text-slate-900">Datos personales</h2>
      <form onSubmit={handleSubmit(enviar)} noValidate className="mt-4 space-y-4">
        <Alerta>{mensajes.error}</Alerta>
        <Alerta tipo="exito">{mensajes.exito}</Alerta>
        <Campo id="nombre" etiqueta="Nombre" autoComplete="name" error={errors.nombre} {...register('nombre')} />
        <Campo id="email" etiqueta="Email" type="email" autoComplete="email" error={errors.email} {...register('email')} />
        <Boton type="submit" cargando={isSubmitting} disabled={!isDirty}>
          Guardar cambios
        </Boton>
      </form>
    </Tarjeta>
  );
}

function FormularioPassword() {
  const { mensajes, limpiar, mostrarError, mostrarExito } = useMensajes();
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquemaCambioPassword) });

  async function enviar({ passwordActual, passwordNueva }) {
    limpiar();
    try {
      await actualizarPerfil({ passwordActual, passwordNueva });
      reset();
      mostrarExito('Tu contraseña se cambió.');
    } catch (error) {
      mostrarError(mostrarErroresApi(error, setError, { PASSWORD_ACTUAL_INCORRECTA: 'passwordActual' }));
    }
  }

  return (
    <Tarjeta>
      <h2 className="text-lg font-semibold text-slate-900">Cambiar contraseña</h2>
      <form onSubmit={handleSubmit(enviar)} noValidate className="mt-4 space-y-4">
        <Alerta>{mensajes.error}</Alerta>
        <Alerta tipo="exito">{mensajes.exito}</Alerta>
        <Campo
          id="passwordActual"
          etiqueta="Contraseña actual"
          type="password"
          autoComplete="current-password"
          error={errors.passwordActual}
          {...register('passwordActual')}
        />
        <Campo
          id="passwordNueva"
          etiqueta="Contraseña nueva"
          type="password"
          autoComplete="new-password"
          ayuda="Mínimo 8 caracteres, con al menos una letra y un número."
          error={errors.passwordNueva}
          {...register('passwordNueva')}
        />
        <Campo
          id="confirmarPasswordNueva"
          etiqueta="Repite la contraseña nueva"
          type="password"
          autoComplete="new-password"
          error={errors.confirmarPassword}
          {...register('confirmarPassword')}
        />
        <Boton type="submit" cargando={isSubmitting}>
          Cambiar contraseña
        </Boton>
      </form>
    </Tarjeta>
  );
}

export default function Perfil() {
  const { usuario, actualizarUsuario } = useAuth();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Mi perfil</h1>
        <p className="mt-1 text-sm text-slate-500">
          {nombresRol[usuario.rol]} · en MiniAula desde {new Date(usuario.creadoEn).toLocaleDateString('es')}
        </p>
      </div>
      <FormularioDatos usuario={usuario} alGuardar={actualizarUsuario} />
      <FormularioPassword />
    </div>
  );
}
