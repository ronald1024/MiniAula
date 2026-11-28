function Indicador({ titulo, valor, detalle }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <dt className="text-sm text-slate-500">{titulo}</dt>
      <dd className="mt-1 text-3xl font-bold text-slate-900">{valor}</dd>
      {detalle && <dd className="mt-1 text-xs text-slate-500">{detalle}</dd>}
    </div>
  );
}

function porcentajeDe(parte, total) {
  return total > 0 ? Math.round((parte / total) * 100) : 0;
}

export default function IndicadoresCurso({ resumen }) {
  const { inscritos, completaron, progresoPromedio, notaPromedio } = resumen;

  return (
    <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <Indicador titulo="Inscritos" valor={inscritos} />
      <Indicador titulo="Completaron" valor={completaron} detalle={`${porcentajeDe(completaron, inscritos)} % de los inscritos`} />
      <Indicador titulo="Progreso promedio" valor={`${progresoPromedio} %`} />
      <Indicador
        titulo="Nota promedio"
        valor={notaPromedio ?? '—'}
        detalle={notaPromedio === null ? 'Nadie rindió un cuestionario todavía' : 'Mejor nota de cada cuestionario rendido'}
      />
    </dl>
  );
}
