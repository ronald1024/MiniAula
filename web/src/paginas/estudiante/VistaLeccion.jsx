import { Link, useLocation, useParams } from 'react-router';
import { useFetch } from '../../hooks/useFetch.js';
import { buscarSiguienteLeccion, useProgreso } from '../../hooks/useProgreso.js';
import { obtenerLeccion } from '../../servicios/inscripciones.js';
import Alerta from '../../componentes/ui/Alerta.jsx';
import Cargando from '../../componentes/ui/Cargando.jsx';
import Temario from '../../componentes/lecciones/Temario.jsx';
import LeccionContenido from '../../componentes/lecciones/LeccionContenido.jsx';
import Cuestionario from '../../componentes/cuestionarios/Cuestionario.jsx';

function mensajeDeError(error) {
  if (error.code === 'LECCION_BLOQUEADA') {
    return 'Esta lección está bloqueada: completa o aprueba la anterior para desbloquearla. Elige una lección disponible en el temario.';
  }
  return error.message;
}

function buscarCursoId(leccion, estadoNavegacion) {
  return leccion.datos?.cursoId ?? leccion.error?.details?.cursoId ?? estadoNavegacion?.cursoId ?? null;
}

function CuerpoLeccion({ leccion, siguiente, alCambiar }) {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primario-600">
          {leccion.tipo === 'cuestionario' ? 'Cuestionario' : 'Lección'} {leccion.orden}
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">{leccion.titulo}</h1>
      </header>
      {leccion.tipo === 'cuestionario' ? (
        <Cuestionario key={leccion.id} leccion={leccion} siguiente={siguiente} alTerminar={alCambiar} />
      ) : (
        <LeccionContenido leccion={leccion} siguiente={siguiente} alCompletar={alCambiar} />
      )}
    </div>
  );
}

function ContenidoPrincipal({ leccion, cargando, error, siguiente, alCambiar }) {
  if (error) {
    return (
      <div className="space-y-4">
        <Alerta tipo={error.code === 'LECCION_BLOQUEADA' ? 'aviso' : 'error'}>{mensajeDeError(error)}</Alerta>
        <Link to="/estudiante/cursos" className="text-sm font-semibold text-primario-700 hover:underline">
          Volver a mis cursos
        </Link>
      </div>
    );
  }
  if (cargando && !leccion) return <Cargando texto="Cargando la lección..." />;
  if (!leccion) return null;
  return <CuerpoLeccion leccion={leccion} siguiente={siguiente} alCambiar={alCambiar} />;
}

export default function VistaLeccion() {
  const { id } = useParams();
  const leccionId = Number(id);
  const ubicacion = useLocation();
  const leccion = useFetch(() => obtenerLeccion(leccionId), [leccionId]);
  const cursoId = buscarCursoId(leccion, ubicacion.state);
  const progreso = useProgreso(cursoId);
  const siguiente = buscarSiguienteLeccion(progreso.datos, leccionId);

  function alCambiar() {
    progreso.recargar();
    leccion.recargar();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
      <div className="order-2 lg:order-1">
        {progreso.datos && <Temario progreso={progreso.datos} leccionActualId={leccionId} />}
        {progreso.error && <Alerta>{progreso.error.message}</Alerta>}
      </div>
      <div className="order-1 min-w-0 lg:order-2">
        <ContenidoPrincipal
          leccion={leccion.datos?.id === leccionId ? leccion.datos : null}
          cargando={leccion.cargando}
          error={leccion.error}
          siguiente={siguiente}
          alCambiar={alCambiar}
        />
      </div>
    </div>
  );
}
