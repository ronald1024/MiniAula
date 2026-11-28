export default function BarraProgreso({ porcentaje, etiqueta }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>{etiqueta}</span>
        <span className="font-semibold text-slate-700">{porcentaje}%</span>
      </div>
      <div
        className="mt-1 h-2 overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={porcentaje}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={etiqueta}
      >
        <div className="h-full rounded-full bg-primario-600 transition-all" style={{ width: `${porcentaje}%` }} />
      </div>
    </div>
  );
}
