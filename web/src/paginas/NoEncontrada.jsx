import { Link } from 'react-router';
import EstadoVacio from '../componentes/ui/EstadoVacio.jsx';

export default function NoEncontrada() {
  return (
    <EstadoVacio titulo="Página no encontrada" descripcion="La dirección que buscas no existe.">
      <Link to="/" className="text-sm font-semibold text-primario-700 hover:underline">
        Volver al catálogo
      </Link>
    </EstadoVacio>
  );
}
