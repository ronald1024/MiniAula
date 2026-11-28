import Insignia from '../ui/Insignia.jsx';
import { nombresEstado } from '../../utilidades/cursos.js';

const tonosEstado = { borrador: 'gris', publicado: 'exito', archivado: 'aviso' };

export default function EtiquetaEstado({ estado }) {
  return <Insignia tono={tonosEstado[estado]}>{nombresEstado[estado]}</Insignia>;
}
