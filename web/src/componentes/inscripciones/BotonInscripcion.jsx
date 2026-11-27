import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../hooks/useAuth.js';
import { inscribirse, obtenerProgresoCurso } from '../../servicios/inscripciones.js';
import Alerta from '../ui/Alerta.jsx';
import Boton from '../ui/Boton.jsx';

export default function BotonInscripcion({ cursoId, inscrito }) {
  const { usuario } = useAuth();
  const navegar = useNavigate();
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  if (usuario && usuario.rol !== 'estudiante') return null;

  async function irALeccionActual() {
    const progreso = await obtenerProgresoCurso(cursoId);
    const destino = progreso.leccionActualId ?? progreso.lecciones[0]?.id;
    navegar(destino ? `/lecciones/${destino}` : '/estudiante/cursos', { state: { cursoId } });
  }

  async function alPulsar() {
    if (!usuario) {
      navegar('/login', { state: { desde: `/cursos/${cursoId}` } });
      return;
    }
    setCargando(true);
    setError(null);
    try {
      if (!inscrito) await inscribirse(cursoId);
      await irALeccionActual();
    } catch (errorApi) {
      setError(errorApi.message);
      setCargando(false);
    }
  }

  return (
    <div className="space-y-2">
      <Boton onClick={alPulsar} cargando={cargando} className="w-full sm:w-auto">
        {inscrito ? 'Continuar el curso' : 'Inscribirme'}
      </Boton>
      <Alerta>{error}</Alerta>
    </div>
  );
}
