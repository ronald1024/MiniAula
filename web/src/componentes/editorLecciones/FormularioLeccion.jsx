import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { aDatosApi, esquemaLeccion, valoresDeLeccion } from '../../esquemas/lecciones.js';
import { mostrarErroresApi } from '../../utilidades/erroresApi.js';
import Alerta from '../ui/Alerta.jsx';
import Boton from '../ui/Boton.jsx';
import Campo from '../ui/Campo.jsx';

const tipos = [
  { valor: 'contenido', texto: 'Contenido (texto o video)' },
  { valor: 'cuestionario', texto: 'Cuestionario' },
];

function ElegirTipo({ register }) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium text-slate-700">Tipo de lección</legend>
      <div className="flex flex-wrap gap-4">
        {tipos.map(({ valor, texto }) => (
          <label key={valor} className="flex items-center gap-2 text-sm text-slate-700">
            <input type="radio" value={valor} className="accent-primario-600" {...register('tipo')} />
            {texto}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function CamposContenido({ prefijo, register, errors }) {
  return (
    <>
      <Campo id={`${prefijo}Contenido`} etiqueta="Contenido" como="textarea" rows={6} maxLength={20000} error={errors.contenido} {...register('contenido')} />
      <Campo
        id={`${prefijo}Video`}
        etiqueta="URL del video (opcional)"
        type="url"
        placeholder="https://www.youtube.com/watch?v=..."
        error={errors.videoUrl}
        {...register('videoUrl')}
      />
    </>
  );
}

export default function FormularioLeccion({ leccion, alGuardar, alCancelar }) {
  const [errorGeneral, setErrorGeneral] = useState(null);
  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquemaLeccion), defaultValues: valoresDeLeccion(leccion) });
  const tipo = useWatch({ control, name: 'tipo' });
  const prefijo = leccion ? `leccion${leccion.id}` : 'leccionNueva';

  async function enviar(valores) {
    setErrorGeneral(null);
    try {
      await alGuardar(leccion ? aDatosApi(valores) : { tipo: valores.tipo, ...aDatosApi(valores) });
    } catch (error) {
      setErrorGeneral(mostrarErroresApi(error, setError));
    }
  }

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate className="space-y-4 rounded-lg border border-primario-200 bg-primario-50/40 p-4">
      <Alerta>{errorGeneral}</Alerta>
      {!leccion && <ElegirTipo register={register} />}
      <Campo id={`${prefijo}Titulo`} etiqueta="Título" maxLength={150} error={errors.titulo} {...register('titulo')} />
      {tipo === 'contenido' ? (
        <CamposContenido prefijo={prefijo} register={register} errors={errors} />
      ) : (
        <Campo id={`${prefijo}Nota`} etiqueta="Nota mínima para aprobar (1 a 100)" type="number" min={1} max={100} error={errors.notaMinima} {...register('notaMinima')} />
      )}
      <div className="flex flex-wrap gap-2">
        <Boton type="submit" cargando={isSubmitting}>
          {leccion ? 'Guardar lección' : 'Agregar lección'}
        </Boton>
        <Boton variante="secundario" disabled={isSubmitting} onClick={alCancelar}>
          Cancelar
        </Boton>
      </div>
    </form>
  );
}
