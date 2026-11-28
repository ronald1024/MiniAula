import { useState } from 'react';
import Alerta from '../ui/Alerta.jsx';
import Boton from '../ui/Boton.jsx';

function ConfirmarEliminar({ alConfirmar, alCancelar }) {
  const [eliminando, setEliminando] = useState(false);
  const [error, setError] = useState(null);

  async function confirmar() {
    setEliminando(true);
    setError(null);
    try {
      await alConfirmar();
    } catch (errorApi) {
      setError(errorApi.message);
      setEliminando(false);
    }
  }

  return (
    <div className="space-y-2 rounded-lg bg-peligro-50 p-3">
      <p className="text-sm text-peligro-700">¿Eliminar esta pregunta? No se puede deshacer.</p>
      <Alerta>{error}</Alerta>
      <div className="flex gap-2">
        <Boton variante="peligro" cargando={eliminando} onClick={confirmar}>
          Sí, eliminar
        </Boton>
        <Boton variante="secundario" onClick={alCancelar}>
          No
        </Boton>
      </div>
    </div>
  );
}

export default function TarjetaPregunta({ pregunta, numero, alEditar, alEliminar }) {
  const [confirmando, setConfirmando] = useState(false);

  return (
    <li className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="font-semibold text-slate-900">
        {numero}. {pregunta.enunciado}
      </p>
      <ul className="space-y-1">
        {pregunta.opciones.map((opcion, indice) => (
          <li
            key={opcion}
            className={`rounded-lg px-3 py-1.5 text-sm ${indice === pregunta.indiceCorrecto ? 'bg-exito-50 font-semibold text-exito-700' : 'text-slate-600'}`}
          >
            {indice === pregunta.indiceCorrecto ? '✓ ' : ''}
            {opcion}
          </li>
        ))}
      </ul>
      {confirmando ? (
        <ConfirmarEliminar alConfirmar={alEliminar} alCancelar={() => setConfirmando(false)} />
      ) : (
        <div className="flex gap-2">
          <Boton variante="secundario" onClick={alEditar}>
            Editar
          </Boton>
          <button
            type="button"
            onClick={() => setConfirmando(true)}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-peligro-700 hover:bg-peligro-50"
          >
            Eliminar
          </button>
        </div>
      )}
    </li>
  );
}
