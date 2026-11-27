import { useState } from 'react';
import { eliminarCurso } from '../../servicios/cursos.js';
import Alerta from '../ui/Alerta.jsx';
import Boton from '../ui/Boton.jsx';

export default function BotonEliminarCurso({ curso, alEliminar }) {
  const [confirmando, setConfirmando] = useState(false);
  const [eliminando, setEliminando] = useState(false);
  const [error, setError] = useState(null);

  if (curso.totalInscritos > 0) {
    return <p className="text-xs text-slate-500">Tiene inscritos: no se puede eliminar, solo archivar.</p>;
  }

  async function eliminar() {
    setEliminando(true);
    setError(null);
    try {
      await eliminarCurso(curso.id);
      alEliminar();
    } catch (errorApi) {
      setError(errorApi.message);
      setEliminando(false);
      setConfirmando(false);
    }
  }

  if (!confirmando) {
    return (
      <div className="space-y-2">
        <Boton variante="texto" className="text-peligro-700 hover:bg-peligro-50" onClick={() => setConfirmando(true)}>
          Eliminar
        </Boton>
        <Alerta>{error}</Alerta>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Confirmar eliminación">
      <span className="text-sm text-slate-700">¿Eliminar el curso y sus lecciones?</span>
      <Boton variante="peligro" cargando={eliminando} onClick={eliminar}>
        Sí, eliminar
      </Boton>
      <Boton variante="secundario" disabled={eliminando} onClick={() => setConfirmando(false)}>
        Cancelar
      </Boton>
    </div>
  );
}
