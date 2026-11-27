import Boton from './Boton.jsx';

export default function Paginacion({ pagina, totalPaginas, alCambiar }) {
  if (totalPaginas <= 1) return null;

  return (
    <nav className="flex items-center justify-between gap-4" aria-label="Paginación">
      <Boton variante="secundario" disabled={pagina <= 1} onClick={() => alCambiar(pagina - 1)}>
        Anterior
      </Boton>
      <p className="text-sm text-slate-600">
        Página {pagina} de {totalPaginas}
      </p>
      <Boton variante="secundario" disabled={pagina >= totalPaginas} onClick={() => alCambiar(pagina + 1)}>
        Siguiente
      </Boton>
    </nav>
  );
}
