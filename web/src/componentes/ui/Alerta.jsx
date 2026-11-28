const estilos = {
  error: 'border-peligro-600/30 bg-peligro-50 text-peligro-700',
  exito: 'border-exito-600/30 bg-exito-50 text-exito-700',
  aviso: 'border-aviso-700/30 bg-aviso-50 text-aviso-700',
  info: 'border-primario-200 bg-primario-50 text-primario-800',
};

export default function Alerta({ tipo = 'error', children }) {
  if (!children) return null;
  return (
    <div role={tipo === 'error' ? 'alert' : 'status'} className={`rounded-lg border px-4 py-3 text-sm ${estilos[tipo]}`}>
      {children}
    </div>
  );
}
