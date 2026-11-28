import { useCategorias } from '../../hooks/useCategorias.js';
import { useFetch } from '../../hooks/useFetch.js';
import { listarCursosInstructor } from '../../servicios/cursos.js';
import FilaCursoInstructor from '../../componentes/cursos/FilaCursoInstructor.jsx';
import Cargando from '../../componentes/ui/Cargando.jsx';
import EnlaceBoton from '../../componentes/ui/EnlaceBoton.jsx';
import ErrorCarga from '../../componentes/ui/ErrorCarga.jsx';
import EstadoVacio from '../../componentes/ui/EstadoVacio.jsx';

function ListaCursos({ cursos, nombreCategoria, alCambiar }) {
  if (cursos.length === 0) {
    return (
      <EstadoVacio titulo="Todavía no creaste cursos" descripcion="Crea tu primer curso: nace en borrador y lo publicas cuando tenga lecciones.">
        <EnlaceBoton to="/instructor/cursos/nuevo">Crear un curso</EnlaceBoton>
      </EstadoVacio>
    );
  }

  return (
    <ul className="space-y-4">
      {cursos.map((curso) => (
        <FilaCursoInstructor key={curso.id} curso={curso} nombreCategoria={nombreCategoria} alCambiar={alCambiar} />
      ))}
    </ul>
  );
}

export default function CursosInstructor() {
  const { nombreCategoria, recargarCategorias } = useCategorias();
  const { datos: cursos, error, cargando, recargar } = useFetch(listarCursosInstructor);

  function reintentar() {
    recargar();
    recargarCategorias();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Mis cursos</h1>
          <p className="mt-1 text-sm text-slate-500">Todos tus cursos, en cualquier estado.</p>
        </div>
        <EnlaceBoton to="/instructor/cursos/nuevo">Nuevo curso</EnlaceBoton>
      </div>
      {cargando && <Cargando texto="Cargando tus cursos..." />}
      {error && <ErrorCarga error={error} alReintentar={reintentar} />}
      {cursos && !cargando && !error && <ListaCursos cursos={cursos} nombreCategoria={nombreCategoria} alCambiar={recargar} />}
    </div>
  );
}
