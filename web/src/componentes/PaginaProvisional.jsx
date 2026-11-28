import Tarjeta from './ui/Tarjeta.jsx';

export default function PaginaProvisional({ titulo, descripcion, requisitos }) {
  return (
    <Tarjeta>
      <p className="text-xs font-semibold uppercase tracking-wide text-primario-600">Pantalla provisional</p>
      <h1 className="mt-1 text-2xl font-bold text-slate-900">{titulo}</h1>
      <p className="mt-2 text-sm text-slate-600">{descripcion}</p>
      {requisitos && <p className="mt-4 text-xs text-slate-500">Cubre: {requisitos}</p>}
    </Tarjeta>
  );
}
