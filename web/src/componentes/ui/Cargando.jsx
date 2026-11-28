export default function Cargando({ texto = 'Cargando...' }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-12 text-sm text-slate-500">
      <span className="size-5 animate-spin rounded-full border-2 border-primario-600 border-t-transparent" aria-hidden="true" />
      {texto}
    </div>
  );
}
