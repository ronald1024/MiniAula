import { useState } from 'react';
import { cambiarEstadoCurso } from '../../servicios/cursos.js';
import Alerta from '../ui/Alerta.jsx';
import Boton from '../ui/Boton.jsx';
import { accionesPorEstado } from '../../utilidades/cursos.js';

function mensajeError(error) {
  if (error.code !== 'CUESTIONARIO_SIN_PREGUNTAS' || !Array.isArray(error.details)) return error.message;
  return `${error.message}: ${error.details.map((leccion) => leccion.titulo).join(', ')}`;
}

export default function AccionesEstado({ curso, alCambiar }) {
  const [enCurso, setEnCurso] = useState(null);
  const [error, setError] = useState(null);

  async function cambiar(estado) {
    setEnCurso(estado);
    setError(null);
    try {
      alCambiar(await cambiarEstadoCurso(curso.id, estado));
    } catch (errorApi) {
      setError(mensajeError(errorApi));
    } finally {
      setEnCurso(null);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {accionesPorEstado[curso.estado].map(({ estado, texto }) => (
          <Boton
            key={estado}
            variante={estado === 'archivado' ? 'secundario' : 'primario'}
            cargando={enCurso === estado}
            disabled={enCurso !== null}
            onClick={() => cambiar(estado)}
          >
            {texto}
          </Boton>
        ))}
      </div>
      <Alerta>{error}</Alerta>
    </div>
  );
}
