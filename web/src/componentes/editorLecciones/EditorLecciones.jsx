import { useState } from 'react';
import { crearLeccion, editarLeccion, eliminarLeccion, reordenarLecciones } from '../../servicios/lecciones.js';
import Alerta from '../ui/Alerta.jsx';
import Boton from '../ui/Boton.jsx';
import FilaLeccion from './FilaLeccion.jsx';
import FormularioLeccion from './FormularioLeccion.jsx';

function intercambiar(lista, posicion, destino) {
  const copia = [...lista];
  [copia[posicion], copia[destino]] = [copia[destino], copia[posicion]];
  return copia;
}

export default function EditorLecciones({ cursoId, lecciones, alCambiar }) {
  const [agregando, setAgregando] = useState(false);
  const [moviendo, setMoviendo] = useState(false);
  const [error, setError] = useState(null);

  async function crear(datos) {
    const nueva = await crearLeccion(cursoId, datos);
    alCambiar([...lecciones, { ...nueva, totalPreguntas: 0 }]);
    setAgregando(false);
  }

  async function guardar(id, datos) {
    const editada = await editarLeccion(id, datos);
    alCambiar(lecciones.map((leccion) => (leccion.id === id ? { ...leccion, ...editada } : leccion)));
  }

  async function eliminar(id) {
    await eliminarLeccion(id);
    const restantes = lecciones.filter((leccion) => leccion.id !== id);
    alCambiar(restantes.map((leccion, posicion) => ({ ...leccion, orden: posicion + 1 })));
  }

  async function mover(posicion, desplazamiento) {
    const ids = intercambiar(lecciones, posicion, posicion + desplazamiento).map((leccion) => leccion.id);
    setMoviendo(true);
    setError(null);
    try {
      const ordenadas = await reordenarLecciones(cursoId, ids);
      const porId = new Map(lecciones.map((leccion) => [leccion.id, leccion]));
      alCambiar(ordenadas.map(({ id, orden }) => ({ ...porId.get(id), orden })));
    } catch (errorApi) {
      setError(errorApi.message);
    } finally {
      setMoviendo(false);
    }
  }

  return (
    <div className="space-y-4">
      <Alerta>{error}</Alerta>
      {lecciones.length === 0 && !agregando && (
        <p className="text-sm text-slate-500">Este curso todavía no tiene lecciones. Necesita al menos una para publicarse.</p>
      )}
      <ol className="divide-y divide-slate-200">
        {lecciones.map((leccion, posicion) => (
          <FilaLeccion
            key={leccion.id}
            leccion={leccion}
            esPrimera={posicion === 0}
            esUltima={posicion === lecciones.length - 1}
            ocupado={moviendo}
            alMover={(desplazamiento) => mover(posicion, desplazamiento)}
            alGuardar={(datos) => guardar(leccion.id, datos)}
            alEliminar={() => eliminar(leccion.id)}
          />
        ))}
      </ol>
      {agregando ? (
        <FormularioLeccion alGuardar={crear} alCancelar={() => setAgregando(false)} />
      ) : (
        <Boton variante="secundario" onClick={() => setAgregando(true)}>
          Agregar lección
        </Boton>
      )}
    </div>
  );
}
