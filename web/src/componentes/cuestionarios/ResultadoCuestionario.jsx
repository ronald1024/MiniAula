import Boton from '../ui/Boton.jsx';
import EnlaceSiguiente from '../lecciones/EnlaceSiguiente.jsx';

function Dato({ etiqueta, valor }) {
  return (
    <div className="rounded-lg bg-white/70 px-3 py-2">
      <p className="text-xs text-slate-500">{etiqueta}</p>
      <p className="text-lg font-bold text-slate-900">{valor}</p>
    </div>
  );
}

function mensajeFinal(resultado) {
  if (resultado.leccionAprobada) return 'Desbloqueaste la siguiente lección.';
  if (resultado.intentosRestantes > 0) return 'Repasa las lecciones anteriores e inténtalo de nuevo.';
  return 'Usaste los 3 intentos sin aprobar: quedaste en este punto del curso.';
}

export default function ResultadoCuestionario({ resultado, siguiente, cursoId, alReintentar }) {
  const color = resultado.aprobado ? 'border-exito-600/30 bg-exito-50' : 'border-peligro-600/30 bg-peligro-50';

  return (
    <section aria-live="polite" className={`space-y-4 rounded-xl border p-6 ${color}`}>
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Resultado del intento {resultado.intento}</p>
        <p className={`mt-1 text-3xl font-bold ${resultado.aprobado ? 'text-exito-700' : 'text-peligro-700'}`}>
          {resultado.nota} / 100 · {resultado.aprobado ? 'Aprobado' : 'No aprobado'}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Dato etiqueta="Correctas" valor={`${resultado.correctas} de ${resultado.totalPreguntas}`} />
        <Dato etiqueta="Nota mínima" valor={resultado.notaMinima} />
        <Dato etiqueta="Mejor nota" valor={resultado.mejorNota} />
        <Dato etiqueta="Intentos restantes" valor={resultado.intentosRestantes} />
      </div>
      <p className="text-sm text-slate-700">{mensajeFinal(resultado)}</p>
      <div className="flex flex-wrap gap-3">
        {resultado.leccionAprobada && <EnlaceSiguiente siguiente={siguiente} cursoId={cursoId} />}
        {resultado.intentosRestantes > 0 && (
          <Boton variante="secundario" onClick={alReintentar}>
            Intentar de nuevo
          </Boton>
        )}
      </div>
    </section>
  );
}
