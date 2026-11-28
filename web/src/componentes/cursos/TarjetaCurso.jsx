import { Link } from 'react-router';
import Insignia from '../ui/Insignia.jsx';
import Portada from './Portada.jsx';
import { nombresNivel, textoLecciones } from '../../utilidades/cursos.js';

export default function TarjetaCurso({ curso, nombreCategoria }) {
  return (
    <Link
      to={`/cursos/${curso.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primario-600"
    >
      <Portada key={curso.portadaUrl} url={curso.portadaUrl} className="aspect-video w-full" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap gap-2">
          <Insignia tono="primario">{nombreCategoria(curso.categoria)}</Insignia>
          <Insignia>{nombresNivel[curso.nivel]}</Insignia>
        </div>
        <h2 className="text-base font-semibold text-slate-900 group-hover:text-primario-700">{curso.titulo}</h2>
        <p className="line-clamp-3 text-sm text-slate-600">{curso.descripcion}</p>
        <p className="mt-auto pt-2 text-xs text-slate-500">
          {curso.instructor.nombre} · {textoLecciones(curso.totalLecciones)}
        </p>
      </div>
    </Link>
  );
}
