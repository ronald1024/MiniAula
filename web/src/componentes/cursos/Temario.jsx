import Insignia from '../ui/Insignia.jsx';

export default function Temario({ lecciones }) {
  if (lecciones.length === 0) return <p className="text-sm text-slate-500">Este curso todavía no tiene lecciones.</p>;

  return (
    <ol className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
      {lecciones.map((leccion) => (
        <li key={leccion.id} className="flex items-center gap-3 px-4 py-3">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
            {leccion.orden}
          </span>
          <span className="flex-1 text-sm text-slate-800">{leccion.titulo}</span>
          {leccion.tipo === 'cuestionario' && <Insignia tono="primario">Cuestionario</Insignia>}
        </li>
      ))}
    </ol>
  );
}
