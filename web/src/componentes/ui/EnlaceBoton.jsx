import { Link } from 'react-router';
import { clasesBoton } from '../../utilidades/estilosBoton.js';

export default function EnlaceBoton({ variante = 'primario', className = '', ...props }) {
  return <Link className={clasesBoton(variante, className)} {...props} />;
}
