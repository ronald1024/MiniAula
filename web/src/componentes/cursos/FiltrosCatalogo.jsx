import Boton from '../ui/Boton.jsx';

const estiloEntrada =
  'block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-primario-500 focus:ring-2 focus:ring-primario-500/30';

export default function FiltrosCatalogo({ filtros, categorias, alCambiar }) {
  function buscar(evento) {
    evento.preventDefault();
    alCambiar({ q: new FormData(evento.currentTarget).get('q').trim() });
  }

  return (
    <form key={filtros.q} onSubmit={buscar} role="search" className="flex flex-col gap-3 sm:flex-row">
      <label htmlFor="busqueda" className="sr-only">
        Buscar por título
      </label>
      <input id="busqueda" name="q" type="search" defaultValue={filtros.q} maxLength={100} placeholder="Buscar por título" className={estiloEntrada} />
      <label htmlFor="categoria" className="sr-only">
        Categoría
      </label>
      <select
        id="categoria"
        value={filtros.categoria}
        onChange={(evento) => alCambiar({ categoria: evento.target.value })}
        className={`${estiloEntrada} sm:w-56`}
      >
        <option value="">Todas las categorías</option>
        {categorias.map((categoria) => (
          <option key={categoria.valor} value={categoria.valor}>
            {categoria.etiqueta}
          </option>
        ))}
      </select>
      <Boton type="submit">Buscar</Boton>
    </form>
  );
}
