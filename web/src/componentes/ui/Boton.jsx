import { clasesBoton } from '../../utilidades/estilosBoton.js';

export default function Boton({ variante = 'primario', cargando = false, className = '', children, disabled, ...props }) {
  return (
    <button type="button" disabled={disabled || cargando} className={clasesBoton(variante, className)} {...props}>
      {cargando && <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />}
      {children}
    </button>
  );
}
