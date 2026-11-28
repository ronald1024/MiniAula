import { useSearchParams } from 'react-router';
import { useCategorias } from '../../hooks/useCategorias.js';
import { useFetch } from '../../hooks/useFetch.js';
import { listarCatalogo } from '../../servicios/cursos.js';
import FiltrosCatalogo from '../../componentes/cursos/FiltrosCatalogo.jsx';
import TarjetaCurso from '../../componentes/cursos/TarjetaCurso.jsx';
import Boton from '../../componentes/ui/Boton.jsx';
import Cargando from '../../componentes/ui/Cargando.jsx';
import ErrorCarga from '../../componentes/ui/ErrorCarga.jsx';
import EstadoVacio from '../../componentes/ui/EstadoVacio.jsx';
import Paginacion from '../../componentes/ui/Paginacion.jsx';

function leerFiltros(parametros) {
  const pagina = Number(parametros.get('page'));
  return {
    q: parametros.get('q') ?? '',
    categoria: parametros.get('categoria') ?? '',
    page: Number.isInteger(pagina) && pagina > 0 ? pagina : 1,
  };
}

function aParametros(filtros) {
  const parametros = {};
  if (filtros.q) parametros.q = filtros.q;
  if (filtros.categoria) parametros.categoria = filtros.categoria;
  if (filtros.page > 1) parametros.page = String(filtros.page);
  return parametros;
}

function textoPaginas(total) {
  return total === 1 ? 'Todos los resultados están en la primera página.' : `Hay ${total} páginas de resultados.`;
}

function SinResultados({ hayFiltros, alLimpiar }) {
  return (
    <EstadoVacio
      titulo={hayFiltros ? 'No encontramos cursos con esos filtros' : 'Todavía no hay cursos publicados'}
      descripcion={hayFiltros ? 'Prueba con otra búsqueda o con otra categoría.' : 'Vuelve pronto: los instructores están preparando sus cursos.'}
    >
      {hayFiltros && (
        <Boton variante="secundario" onClick={alLimpiar}>
          Ver todos los cursos
        </Boton>
      )}
    </EstadoVacio>
  );
}

function Resultados({ datos, filtros, nombreCategoria, alCambiar }) {
  const { cursos, meta } = datos;
  if (cursos.length === 0 && meta.total > 0) {
    return (
      <EstadoVacio titulo="Esta página no tiene cursos" descripcion={textoPaginas(meta.totalPaginas)}>
        <Boton variante="secundario" onClick={() => alCambiar({ page: 1 })}>
          Ir a la primera página
        </Boton>
      </EstadoVacio>
    );
  }
  if (cursos.length === 0) {
    const hayFiltros = Boolean(filtros.q || filtros.categoria);
    return <SinResultados hayFiltros={hayFiltros} alLimpiar={() => alCambiar({ q: '', categoria: '' })} />;
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500">{meta.total === 1 ? '1 curso' : `${meta.total} cursos`}</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cursos.map((curso) => (
          <TarjetaCurso key={curso.id} curso={curso} nombreCategoria={nombreCategoria} />
        ))}
      </div>
      <Paginacion pagina={meta.page} totalPaginas={meta.totalPaginas} alCambiar={(page) => alCambiar({ page })} />
    </div>
  );
}

export default function Catalogo() {
  const [parametros, setParametros] = useSearchParams();
  const filtros = leerFiltros(parametros);
  const { categorias, nombreCategoria, recargarCategorias } = useCategorias();
  const { datos, error, cargando, recargar } = useFetch(
    () => listarCatalogo(filtros),
    [filtros.q, filtros.categoria, filtros.page],
  );

  function reintentar() {
    recargar();
    recargarCategorias();
  }

  function cambiarFiltros(cambios) {
    setParametros(aParametros({ ...filtros, page: 1, ...cambios }));
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Catálogo de cursos</h1>
        <p className="mt-1 text-sm text-slate-500">Encuentra un curso corto y empieza a aprender.</p>
      </div>
      <FiltrosCatalogo filtros={filtros} categorias={categorias} alCambiar={cambiarFiltros} />
      {cargando && <Cargando texto="Buscando cursos..." />}
      {error && <ErrorCarga error={error} alReintentar={reintentar} />}
      {datos && !cargando && !error && (
        <Resultados datos={datos} filtros={filtros} nombreCategoria={nombreCategoria} alCambiar={cambiarFiltros} />
      )}
    </div>
  );
}
