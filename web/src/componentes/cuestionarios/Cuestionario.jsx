import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { rendirCuestionario } from '../../servicios/cuestionarios.js';
import Alerta from '../ui/Alerta.jsx';
import Boton from '../ui/Boton.jsx';
import EnlaceSiguiente from '../lecciones/EnlaceSiguiente.jsx';
import ResultadoCuestionario from './ResultadoCuestionario.jsx';

function nombreCampo(preguntaId) {
  return `pregunta${preguntaId}`;
}

function armarRespuestas(preguntas, valores) {
  return preguntas.map((pregunta) => ({ preguntaId: pregunta.id, indice: Number(valores[nombreCampo(pregunta.id)]) }));
}

function Estado({ leccion }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1 rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-700">
      <span>Nota mínima: <strong>{leccion.notaMinima}</strong></span>
      <span>Intentos usados: <strong>{leccion.intentos} de 3</strong></span>
      <span>Mejor nota: <strong>{leccion.mejorNota ?? '—'}</strong></span>
      {leccion.aprobada && <span className="font-semibold text-exito-700">✓ Aprobado</span>}
    </div>
  );
}

function Pregunta({ pregunta, numero, registro, error }) {
  return (
    <fieldset className="space-y-2 rounded-xl border border-slate-200 bg-white p-4">
      <legend className="px-1 text-sm font-semibold text-slate-900">
        {numero}. {pregunta.enunciado}
      </legend>
      {pregunta.opciones.map((opcion, indice) => (
        <label
          key={opcion}
          className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50 has-checked:border-primario-600 has-checked:bg-primario-50"
        >
          <input type="radio" value={indice} className="accent-primario-600" {...registro} />
          {opcion}
        </label>
      ))}
      {error && <p className="text-xs text-peligro-700">{error.message}</p>}
    </fieldset>
  );
}

export default function Cuestionario({ leccion, siguiente, alTerminar }) {
  const [resultado, setResultado] = useState(null);
  const [errorGeneral, setErrorGeneral] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const sinIntentos = leccion.intentosRestantes === 0;

  async function enviar(valores) {
    setErrorGeneral(null);
    try {
      setResultado(await rendirCuestionario(leccion.id, armarRespuestas(leccion.preguntas, valores)));
      alTerminar();
    } catch (errorApi) {
      setErrorGeneral(errorApi.message);
    }
  }

  function reintentar() {
    reset();
    setResultado(null);
  }

  if (resultado) {
    return <ResultadoCuestionario resultado={resultado} siguiente={siguiente} cursoId={leccion.cursoId} alReintentar={reintentar} />;
  }

  return (
    <div className="space-y-6">
      <Estado leccion={leccion} />
      {sinIntentos ? (
        <Alerta tipo={leccion.aprobada ? 'info' : 'aviso'}>
          {leccion.aprobada
            ? 'Ya usaste tus 3 intentos. Tu mejor nota quedó guardada.'
            : 'Usaste los 3 intentos sin aprobar: quedaste en este punto del curso.'}
        </Alerta>
      ) : (
        <form onSubmit={handleSubmit(enviar)} noValidate className="space-y-4">
          <Alerta>{errorGeneral}</Alerta>
          {leccion.preguntas.map((pregunta, posicion) => (
            <Pregunta
              key={pregunta.id}
              pregunta={pregunta}
              numero={posicion + 1}
              error={errors[nombreCampo(pregunta.id)]}
              registro={register(nombreCampo(pregunta.id), { required: 'Elige una respuesta' })}
            />
          ))}
          <Boton type="submit" cargando={isSubmitting}>
            Enviar respuestas
          </Boton>
        </form>
      )}
      {leccion.aprobada && <EnlaceSiguiente siguiente={siguiente} cursoId={leccion.cursoId} />}
    </div>
  );
}
