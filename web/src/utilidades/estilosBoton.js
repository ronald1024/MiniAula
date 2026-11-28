const variantes = {
  primario: 'bg-primario-600 text-white hover:bg-primario-700 focus-visible:outline-primario-600',
  secundario: 'bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50 focus-visible:outline-primario-600',
  peligro: 'bg-peligro-600 text-white hover:bg-peligro-700 focus-visible:outline-peligro-600',
  texto: 'text-primario-700 hover:bg-primario-50 focus-visible:outline-primario-600',
  textoPeligro: 'text-peligro-700 hover:bg-peligro-50 focus-visible:outline-peligro-600',
};

export function clasesBoton(variante = 'primario', extra = '') {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60';
  return `${base} ${variantes[variante]} ${extra}`;
}
