export default function EstadoVacio({ titulo, descripcion, children }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <p className="text-base font-semibold text-slate-800">{titulo}</p>
      {descripcion && <p className="mt-1 text-sm text-slate-500">{descripcion}</p>}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
