import { Link, useParams } from 'react-router';
import { useAuth } from '../../hooks/useAuth.js';
import { useCategorias } from '../../hooks/useCategorias.js';
import { useFetch } from '../../hooks/useFetch.js';
import { obtenerCurso } from '../../servicios/cursos.js';
import Portada from '../../componentes/cursos/Portada.jsx';
import BotonInscripcion from '../../componentes/inscripciones/BotonInscripcion.jsx';
import Temario from '../../componentes/cursos/Temario.jsx';
import Cargando from '../../componentes/ui/Cargando.jsx';
import EnlaceBoton from '../../componentes/ui/EnlaceBoton.jsx';
import ErrorCarga from '../../componentes/ui/ErrorCarga.jsx';
import EstadoVacio from '../../componentes/ui/EstadoVacio.jsx';
import Insignia from '../../componentes/ui/Insignia.jsx';
import { nombresNivel, textoLecciones } from '../../utilidades/cursos.js';

function CursoNoEncontrado() {
  return (
    <EstadoVacio titulo="No encontramos este curso" descripcion="Puede que no exista o que ya no esté publicado.">
      <Link to="/" className="text-sm font-semibold text-primario-700 hover:underline">
        Volver al catálogo
      </Link>
    </EstadoVacio>
  );
}

function Resumen({ curso }) {
  const { usuario } = useAuth();
  const esDueno = usuario?.rol === 'instructor' && usuario.id === curso.instructor.id;

  return (
    <aside className="h-fit space-y-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <Portada key={curso.portadaUrl} url={curso.portadaUrl} className="aspect-video w-full" />
      <dl className="space-y-2 px-6 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-slate-500">Instructor</dt>
          <dd className="font-medium text-slate-800">{curso.instructor.nombre}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-slate-500">Nivel</dt>
          <dd className="font-medium text-slate-800">{nombresNivel[curso.nivel]}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-slate-500">Contenido</dt>
          <dd className="font-medium text-slate-800">{textoLecciones(curso.totalLecciones)}</dd>
        </div>
      </dl>
      <div className="px-6 pb-6">
        <BotonInscripcion key={curso.id} cursoId={curso.id} inscrito={curso.inscrito} />
        {esDueno && (
          <EnlaceBoton variante="secundario" to={`/instructor/cursos/${curso.id}/editar`} className="w-full">
            Editar curso
          </EnlaceBoton>
        )}
      </div>
    </aside>
  );
}

function ContenidoCurso({ curso, nombreCategoria }) {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <div className="space-y-3">
          <Link to="/" className="text-sm font-medium text-primario-700 hover:underline">
            ← Catálogo
          </Link>
          <div className="flex flex-wrap gap-2">
            <Insignia tono="primario">{nombreCategoria(curso.categoria)}</Insignia>
            <Insignia>{nombresNivel[curso.nivel]}</Insignia>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">{curso.titulo}</h1>
          <p className="whitespace-pre-line text-slate-600">{curso.descripcion}</p>
        </div>
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900">Temario</h2>
          <Temario lecciones={curso.lecciones} />
        </section>
      </div>
      <Resumen curso={curso} />
    </div>
  );
}

export default function DetalleCurso() {
  const { id } = useParams();
  const { nombreCategoria, recargarCategorias } = useCategorias();
  const { datos: curso, error, cargando, recargar } = useFetch(() => obtenerCurso(id), [id]);

  function reintentar() {
    recargar();
    recargarCategorias();
  }

  if (cargando) return <Cargando texto="Cargando el curso..." />;
  if (error?.status === 404 || error?.status === 400) return <CursoNoEncontrado />;
  if (error) return <ErrorCarga error={error} alReintentar={reintentar} />;
  return <ContenidoCurso curso={curso} nombreCategoria={nombreCategoria} />;
}
