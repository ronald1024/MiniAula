import { useState } from 'react';
import { completarLeccion } from '../../servicios/inscripciones.js';
import { obtenerVideoIncrustado } from '../../utilidades/video.js';
import Alerta from '../ui/Alerta.jsx';
import Boton from '../ui/Boton.jsx';
import EnlaceSiguiente from './EnlaceSiguiente.jsx';

function Video({ url }) {
  const incrustado = obtenerVideoIncrustado(url);
  if (!incrustado) {
    return (
      <a href={url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-primario-700 hover:underline">
        Ver el video de la lección ↗
      </a>
    );
  }
  return (
    <div className="aspect-video overflow-hidden rounded-xl bg-slate-900">
      <iframe
        src={incrustado}
        title="Video de la lección"
        className="size-full"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

export default function LeccionContenido({ leccion, siguiente, alCompletar }) {
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);

  async function marcarCompletada() {
    setEnviando(true);
    setError(null);
    try {
      await completarLeccion(leccion.id);
      alCompletar();
    } catch (errorApi) {
      setError(errorApi.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <article className="space-y-6">
      {leccion.videoUrl && <Video url={leccion.videoUrl} />}
      {leccion.contenido && <p className="whitespace-pre-line leading-relaxed text-slate-700">{leccion.contenido}</p>}
      <Alerta>{error}</Alerta>
      <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
        {leccion.completada ? (
          <>
            <span className="text-sm font-semibold text-exito-700">✓ Lección completada</span>
            <EnlaceSiguiente siguiente={siguiente} cursoId={leccion.cursoId} />
          </>
        ) : (
          <Boton onClick={marcarCompletada} cargando={enviando}>
            Marcar como completada
          </Boton>
        )}
      </div>
    </article>
  );
}
