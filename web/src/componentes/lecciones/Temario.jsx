import { Link } from 'react-router';
import BarraProgreso from '../progreso/BarraProgreso.jsx';

const estilosEstado = {
  completada: { icono: '✓', clase: 'bg-exito-600 text-white', texto: 'Completada' },
  disponible: { icono: '•', clase: 'bg-primario-600 text-white', texto: 'Disponible' },
  bloqueada: { icono: '🔒', clase: 'bg-slate-200 text-slate-500', texto: 'Bloqueada' },
  reprobada: { icono: '✕', clase: 'bg-peligro-600 text-white', texto: 'Reprobada' },
};

function ItemTemario({ leccion, cursoId, esActual }) {
  const estilo = estilosEstado[leccion.estado];
  const contenido = (
    <>
      <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs ${estilo.clase}`} aria-hidden="true">
        {estilo.icono}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">
          {leccion.orden}. {leccion.titulo}
        </span>
        <span className="block text-xs text-slate-500">
          {leccion.tipo === 'cuestionario' ? 'Cuestionario' : 'Lección'} · {estilo.texto}
        </span>
      </span>
    </>
  );
  const base = 'flex items-center gap-3 rounded-lg px-3 py-2 text-sm';

  if (leccion.estado === 'bloqueada') {
    return <div className={`${base} cursor-not-allowed text-slate-400`}>{contenido}</div>;
  }
  return (
    <Link
      to={`/lecciones/${leccion.id}`}
      state={{ cursoId }}
      aria-current={esActual ? 'page' : undefined}
      className={`${base} ${esActual ? 'bg-primario-50 text-primario-800' : 'text-slate-700 hover:bg-slate-100'}`}
    >
      {contenido}
    </Link>
  );
}

export default function Temario({ progreso, leccionActualId }) {
  return (
    <nav aria-label="Temario del curso" className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">{progreso.titulo}</p>
      <div className="mt-3">
        <BarraProgreso porcentaje={progreso.porcentaje} etiqueta={`${progreso.completadas} de ${progreso.total} lecciones`} />
      </div>
      <ol className="mt-4 space-y-1">
        {progreso.lecciones.map((leccion) => (
          <li key={leccion.id}>
            <ItemTemario leccion={leccion} cursoId={progreso.cursoId} esActual={leccion.id === leccionActualId} />
          </li>
        ))}
      </ol>
    </nav>
  );
}
