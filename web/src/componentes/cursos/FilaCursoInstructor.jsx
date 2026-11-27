import { Link } from 'react-router';
import AccionesEstado from './AccionesEstado.jsx';
import BotonEliminarCurso from './BotonEliminarCurso.jsx';
import EtiquetaEstado from './EtiquetaEstado.jsx';
import Portada from './Portada.jsx';
import { formatearFecha, nombresNivel, textoInscritos, textoLecciones } from '../../utilidades/cursos.js';

export default function FilaCursoInstructor({ curso, nombreCategoria, alCambiar }) {
  const detalles = [
    nombreCategoria(curso.categoria),
    nombresNivel[curso.nivel],
    textoLecciones(curso.totalLecciones),
    textoInscritos(curso.totalInscritos),
  ];

  return (
    <li className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">
      <Portada key={curso.portadaUrl} url={curso.portadaUrl} className="aspect-video w-full shrink-0 rounded-lg sm:w-40" />
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-base font-semibold text-slate-900">{curso.titulo}</h2>
          <EtiquetaEstado estado={curso.estado} />
        </div>
        <p className="text-sm text-slate-500">{detalles.join(' · ')}</p>
        <p className="text-xs text-slate-400">Actualizado el {formatearFecha(curso.actualizadoEn)}</p>
        <div className="flex flex-wrap items-start gap-2">
          <Link to={`/instructor/cursos/${curso.id}/editar`} className="rounded-lg px-3 py-2 text-sm font-semibold text-primario-700 hover:bg-primario-50">
            Editar
          </Link>
          <Link to={`/instructor/cursos/${curso.id}/panel`} className="rounded-lg px-3 py-2 text-sm font-semibold text-primario-700 hover:bg-primario-50">
            Panel
          </Link>
          <AccionesEstado curso={curso} alCambiar={alCambiar} />
          <BotonEliminarCurso curso={curso} alEliminar={alCambiar} />
        </div>
      </div>
    </li>
  );
}
