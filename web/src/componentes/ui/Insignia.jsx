const tonos = {
  gris: 'bg-slate-100 text-slate-700',
  primario: 'bg-primario-50 text-primario-700',
  exito: 'bg-exito-50 text-exito-700',
  aviso: 'bg-aviso-50 text-aviso-700',
};

export default function Insignia({ tono = 'gris', children }) {
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${tonos[tono]}`}>{children}</span>;
}
