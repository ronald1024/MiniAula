import { Link } from 'react-router';
import { useFetch } from '../../hooks/useFetch.js';
import { listarMisInscripciones } from '../../servicios/inscripciones.js';
import Alerta from '../../componentes/ui/Alerta.jsx';
import Boton from '../../componentes/ui/Boton.jsx';
import Cargando from '../../componentes/ui/Cargando.jsx';
import EstadoVacio from '../../componentes/ui/EstadoVacio.jsx';
import BarraProgreso from '../../componentes/progreso/BarraProgreso.jsx';

function Portada({ url, titulo }) {
  if (!url) return <div className="aspect-video rounded-t-xl bg-slate-200" aria-hidden="true" />;
  return <img src={url} alt={`Portada de ${titulo}`} className="aspect-video w-full rounded-t-xl object-cover" />;
}

function AccionCurso({ inscripcion }) {
  const clase = 'inline-flex rounded-lg px-4 py-2 text-sm font-semibold';
  if (inscripcion.leccionActualId) {
    return (
      <Link
        to={`/lecciones/${inscripcion.leccionActualId}`}
        state={{ cursoId: inscripcion.curso.id }}
        className={`${clase} bg-primario-600 text-white hover:bg-primario-700`}
      >
        {inscripcion.completadas > 0 ? 'Continuar' : 'Empezar'}
      </Link>
    );
  }
  return (
    <Link to={`/cursos/${inscripcion.curso.id}`} className={`${clase} text-primario-700 ring-1 ring-primario-200 hover:bg-primario-50`}>
      Ver el curso
    </Link>
  );
}

function TarjetaInscripcion({ inscripcion }) {
  const { curso } = inscripcion;
  return (
    <li className="flex flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
      <Portada url={curso.portadaUrl} titulo={curso.titulo} />
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-semibold text-slate-900">{curso.titulo}</h2>
            {inscripcion.completado && (
              <span className="rounded-full bg-exito-50 px-2 py-0.5 text-xs font-semibold text-exito-700">Completado</span>
            )}
            {curso.estado === 'archivado' && (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">Archivado</span>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-500">{curso.instructor.nombre}</p>
        </div>
        <BarraProgreso
          porcentaje={inscripcion.porcentaje}
          etiqueta={`${inscripcion.completadas} de ${inscripcion.total} lecciones`}
        />
        <div className="mt-auto">
          <AccionCurso inscripcion={inscripcion} />
        </div>
      </div>
    </li>
  );
}

function Contenido({ datos, cargando, error, recargar }) {
  if (cargando && !datos) return <Cargando texto="Cargando tus cursos..." />;
  if (error) {
    return (
      <div className="space-y-3">
        <Alerta>{error.message}</Alerta>
        <Boton variante="secundario" onClick={recargar}>
          Reintentar
        </Boton>
      </div>
    );
  }
  if (datos.length === 0) {
    return (
      <EstadoVacio titulo="Todavía no estás inscrito en ningún curso" descripcion="Explora el catálogo y elige tu primer curso.">
        <Link to="/" className="text-sm font-semibold text-primario-700 hover:underline">
          Ir al catálogo
        </Link>
      </EstadoVacio>
    );
  }
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {datos.map((inscripcion) => (
        <TarjetaInscripcion key={inscripcion.inscripcionId} inscripcion={inscripcion} />
      ))}
    </ul>
  );
}

export default function MisCursos() {
  const inscripciones = useFetch(listarMisInscripciones, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Mis cursos</h1>
        <p className="mt-1 text-sm text-slate-500">Tu avance en cada curso en el que te inscribiste.</p>
      </div>
      <Contenido {...inscripciones} />
    </div>
  );
}
