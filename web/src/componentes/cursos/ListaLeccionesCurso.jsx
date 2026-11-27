import Insignia from '../ui/Insignia.jsx';

function detalleCuestionario(leccion) {
  const preguntas = leccion.totalPreguntas === 1 ? '1 pregunta' : `${leccion.totalPreguntas} preguntas`;
  return `Nota mínima ${leccion.notaMinima} · ${preguntas}`;
}

export default function ListaLeccionesCurso({ lecciones }) {
  if (lecciones.length === 0) {
    return <p className="text-sm text-slate-500">Este curso todavía no tiene lecciones. Necesita al menos una para publicarse.</p>;
  }

  return (
    <ol className="divide-y divide-slate-200 rounded-lg border border-slate-200">
      {lecciones.map((leccion) => (
        <li key={leccion.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
          <span className="text-sm font-semibold text-slate-500">{leccion.orden}.</span>
          <span className="flex-1 text-sm text-slate-800">{leccion.titulo}</span>
          {leccion.tipo === 'cuestionario' && (
            <>
              <Insignia tono="primario">Cuestionario</Insignia>
              <span className="w-full text-xs text-slate-500 sm:w-auto">{detalleCuestionario(leccion)}</span>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
