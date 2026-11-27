import { useState } from 'react';
import { Link } from 'react-router';
import Alerta from '../ui/Alerta.jsx';
import Boton from '../ui/Boton.jsx';
import Insignia from '../ui/Insignia.jsx';
import FormularioLeccion from './FormularioLeccion.jsx';

const estiloEnlace = 'rounded-lg px-3 py-2 text-sm font-semibold text-primario-700 hover:bg-primario-50';

function detalleLeccion(leccion) {
  if (leccion.tipo === 'cuestionario') {
    const preguntas = leccion.totalPreguntas === 1 ? '1 pregunta' : `${leccion.totalPreguntas} preguntas`;
    return `Nota mínima ${leccion.notaMinima} · ${preguntas}`;
  }
  return [leccion.contenido && 'Texto', leccion.videoUrl && 'Video'].filter(Boolean).join(' · ');
}

function BotonesOrden({ leccion, esPrimera, esUltima, ocupado, alMover }) {
  return (
    <div className="flex flex-col">
      <button
        type="button"
        aria-label={`Subir «${leccion.titulo}»`}
        disabled={esPrimera || ocupado}
        onClick={() => alMover(-1)}
        className="rounded px-2.5 py-1 text-base text-slate-600 hover:bg-slate-100 disabled:opacity-30"
      >
        ↑
      </button>
      <button
        type="button"
        aria-label={`Bajar «${leccion.titulo}»`}
        disabled={esUltima || ocupado}
        onClick={() => alMover(1)}
        className="rounded px-2.5 py-1 text-base text-slate-600 hover:bg-slate-100 disabled:opacity-30"
      >
        ↓
      </button>
    </div>
  );
}

function ConfirmarEliminar({ leccion, alConfirmar, alCancelar }) {
  const [eliminando, setEliminando] = useState(false);

  async function confirmar() {
    setEliminando(true);
    await alConfirmar();
    setEliminando(false);
  }

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Confirmar eliminación">
      <span className="text-sm text-slate-700">¿Eliminar «{leccion.titulo}» y el progreso de los estudiantes en ella?</span>
      <Boton variante="peligro" cargando={eliminando} onClick={confirmar}>
        Sí, eliminar
      </Boton>
      <Boton variante="secundario" disabled={eliminando} onClick={alCancelar}>
        Cancelar
      </Boton>
    </div>
  );
}

function Acciones({ leccion, alEditar, alPedirEliminar }) {
  return (
    <div className="flex flex-wrap gap-1">
      <Boton variante="texto" onClick={alEditar}>
        Editar
      </Boton>
      {leccion.tipo === 'cuestionario' && (
        <Link to={`/instructor/lecciones/${leccion.id}/preguntas`} className={estiloEnlace}>
          Preguntas
        </Link>
      )}
      <Boton variante="textoPeligro" onClick={alPedirEliminar}>
        Eliminar
      </Boton>
    </div>
  );
}

export default function FilaLeccion({ leccion, esPrimera, esUltima, ocupado, alMover, alGuardar, alEliminar }) {
  const [modo, setModo] = useState('ver');
  const [error, setError] = useState(null);
  const sinPreguntas = leccion.tipo === 'cuestionario' && leccion.totalPreguntas === 0;

  async function guardar(datos) {
    await alGuardar(datos);
    setModo('ver');
  }

  async function eliminar() {
    setError(null);
    try {
      await alEliminar();
    } catch (errorApi) {
      setError(errorApi.message);
      setModo('ver');
    }
  }

  if (modo === 'editar') {
    return (
      <li className="py-3">
        <FormularioLeccion leccion={leccion} alGuardar={guardar} alCancelar={() => setModo('ver')} />
      </li>
    );
  }

  return (
    <li className="space-y-2 py-3">
      <div className="flex items-start gap-3">
        <BotonesOrden leccion={leccion} esPrimera={esPrimera} esUltima={esUltima} ocupado={ocupado} alMover={alMover} />
        <div className="flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-slate-500">{leccion.orden}.</span>
            <span className="text-sm font-medium text-slate-800">{leccion.titulo}</span>
            {leccion.tipo === 'cuestionario' && <Insignia tono="primario">Cuestionario</Insignia>}
          </div>
          <p className="text-xs text-slate-500">{detalleLeccion(leccion)}</p>
        </div>
      </div>
      {sinPreguntas && <Alerta tipo="aviso">Este cuestionario no tiene preguntas: los estudiantes no podrán aprobarlo ni seguir avanzando.</Alerta>}
      {modo === 'eliminar' ? (
        <ConfirmarEliminar leccion={leccion} alConfirmar={eliminar} alCancelar={() => setModo('ver')} />
      ) : (
        <Acciones leccion={leccion} alEditar={() => setModo('editar')} alPedirEliminar={() => setModo('eliminar')} />
      )}
      <Alerta>{error}</Alerta>
    </li>
  );
}
