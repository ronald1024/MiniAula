import { useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { aFormulario, aPregunta, esquemaPregunta, maximoOpciones, minimoOpciones } from '../../esquemas/preguntas.js';
import { mostrarErroresApi } from '../../utilidades/erroresApi.js';
import Alerta from '../ui/Alerta.jsx';
import Boton from '../ui/Boton.jsx';
import Campo from '../ui/Campo.jsx';

function adaptarCampo(setError) {
  return (campo, error) => {
    const esOpcion = /^opciones\.\d+$/.test(campo);
    setError(esOpcion ? `${campo}.texto` : campo, error);
  };
}

function FilaOpcion({ indice, registroTexto, registroCorrecta, error, puedeQuitar, alQuitar }) {
  return (
    <div className="flex items-start gap-3">
      <label className="mt-2 flex items-center" title="Marcar como correcta">
        <input type="radio" value={indice} className="size-4 accent-exito-600" aria-label={`Opción ${indice + 1} es la correcta`} {...registroCorrecta} />
      </label>
      <div className="flex-1">
        <input
          aria-label={`Opción ${indice + 1}`}
          placeholder={`Opción ${indice + 1}`}
          className={`block w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:ring-2 ${error ? 'border-peligro-600 focus:ring-peligro-600/30' : 'border-slate-300 focus:border-primario-500 focus:ring-primario-500/30'}`}
          {...registroTexto}
        />
        {error && <p className="mt-1 text-xs text-peligro-700">{error.message}</p>}
      </div>
      {puedeQuitar && (
        <button type="button" onClick={alQuitar} className="mt-1 rounded-lg px-2 py-1 text-sm text-slate-500 hover:bg-slate-100" aria-label={`Quitar opción ${indice + 1}`}>
          ✕
        </button>
      )}
    </div>
  );
}

export default function FormularioPregunta({ pregunta, alGuardar, alCancelar }) {
  const [errorGeneral, setErrorGeneral] = useState(null);
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquemaPregunta), defaultValues: aFormulario(pregunta) });
  const { fields, append, remove } = useFieldArray({ control, name: 'opciones' });

  async function enviar(valores) {
    setErrorGeneral(null);
    try {
      await alGuardar(aPregunta(valores));
    } catch (errorApi) {
      setErrorGeneral(mostrarErroresApi(errorApi, adaptarCampo(setError)));
    }
  }

  const errorOpciones = errors.opciones?.root ?? errors.opciones;

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate className="space-y-4">
      <Alerta>{errorGeneral}</Alerta>
      <Campo id="enunciado" etiqueta="Enunciado" como="textarea" rows={2} error={errors.enunciado} {...register('enunciado')} />
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-slate-700">Opciones (marca la correcta)</legend>
        {fields.map((campo, indice) => (
          <FilaOpcion
            key={campo.id}
            indice={indice}
            registroTexto={register(`opciones.${indice}.texto`)}
            registroCorrecta={register('indiceCorrecto')}
            error={errors.opciones?.[indice]?.texto}
            puedeQuitar={fields.length > minimoOpciones}
            alQuitar={() => remove(indice)}
          />
        ))}
        {errorOpciones?.message && <p className="text-xs text-peligro-700">{errorOpciones.message}</p>}
        {errors.indiceCorrecto && <p className="text-xs text-peligro-700">{errors.indiceCorrecto.message}</p>}
        {fields.length < maximoOpciones && (
          <Boton variante="texto" onClick={() => append({ texto: '' })}>
            + Agregar opción
          </Boton>
        )}
      </fieldset>
      <div className="flex flex-wrap gap-3">
        <Boton type="submit" cargando={isSubmitting}>
          {pregunta ? 'Guardar cambios' : 'Agregar pregunta'}
        </Boton>
        {alCancelar && (
          <Boton variante="secundario" onClick={alCancelar}>
            Cancelar
          </Boton>
        )}
      </div>
    </form>
  );
}
