import Insignia from '../ui/Insignia.jsx';

function textoEstudiantes(total) {
  return `${total} ${total === 1 ? 'estudiante' : 'estudiantes'}`;
}

function Barra({ leccion, inscritos }) {
  const ancho = inscritos > 0 ? (leccion.llegaron / inscritos) * 100 : 0;
  const descripcion = `${leccion.llegaron} de ${inscritos} llegaron a «${leccion.titulo}»`;

  return (
    <div className="h-2 w-full rounded-full bg-slate-100" role="img" aria-label={descripcion} title={descripcion}>
      <div className="h-2 rounded-full bg-primario-500" style={{ width: `${ancho}%` }} />
    </div>
  );
}

function FilaLeccion({ leccion, inscritos, esMayorCaida }) {
  return (
    <li className={`space-y-2 px-4 py-3 ${esMayorCaida ? 'bg-aviso-50' : ''}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-slate-500">{leccion.orden}.</span>
        <span className="flex-1 text-sm font-medium text-slate-800">{leccion.titulo}</span>
        {leccion.tipo === 'cuestionario' && <Insignia tono="primario">Cuestionario</Insignia>}
        {esMayorCaida && <Insignia tono="aviso">Mayor caída</Insignia>}
      </div>
      <Barra leccion={leccion} inscritos={inscritos} />
      <p className="text-xs text-slate-600">
        Llegaron {textoEstudiantes(leccion.llegaron)} · se detienen aquí {textoEstudiantes(leccion.detenidos)}
      </p>
    </li>
  );
}

export default function AvancePorLeccion({ resumen }) {
  const { lecciones, inscritos, mayorCaida } = resumen;

  return (
    <ol className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
      {lecciones.map((leccion) => (
        <FilaLeccion key={leccion.id} leccion={leccion} inscritos={inscritos} esMayorCaida={mayorCaida?.leccionId === leccion.id} />
      ))}
    </ol>
  );
}
