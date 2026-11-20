const estiloEntrada =
  'block w-full rounded-lg border bg-white px-3 py-2 text-sm shadow-sm outline-none transition focus:ring-2';

function claseEntrada(error) {
  return error
    ? `${estiloEntrada} border-peligro-600 focus:ring-peligro-600/30`
    : `${estiloEntrada} border-slate-300 focus:border-primario-500 focus:ring-primario-500/30`;
}

export default function Campo({ id, etiqueta, error, ayuda, como = 'input', children, ...props }) {
  const Elemento = como;
  const idMensaje = `${id}Mensaje`;
  const mensaje = error?.message ?? ayuda;

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {etiqueta}
      </label>
      <Elemento
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={mensaje ? idMensaje : undefined}
        className={claseEntrada(error)}
        {...props}
      >
        {children}
      </Elemento>
      {mensaje && (
        <p id={idMensaje} className={`text-xs ${error ? 'text-peligro-700' : 'text-slate-500'}`}>
          {mensaje}
        </p>
      )}
    </div>
  );
}
