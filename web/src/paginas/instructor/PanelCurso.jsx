import { Link, useParams } from 'react-router';
import { useFetch } from '../../hooks/useFetch.js';
import { obtenerResumenCurso } from '../../servicios/panel.js';
import AvancePorLeccion from '../../componentes/panel/AvancePorLeccion.jsx';
import IndicadoresCurso from '../../componentes/panel/IndicadoresCurso.jsx';
import Alerta from '../../componentes/ui/Alerta.jsx';
import Cargando from '../../componentes/ui/Cargando.jsx';
import ErrorCarga from '../../componentes/ui/ErrorCarga.jsx';
import EstadoVacio from '../../componentes/ui/EstadoVacio.jsx';

function VolverAMisCursos() {
  return (
    <Link to="/instructor/cursos" className="text-sm font-medium text-primario-700 hover:underline">
      ← Mis cursos
    </Link>
  );
}

function AvisoMayorCaida({ mayorCaida }) {
  if (!mayorCaida) return null;
  const estudiantes = mayorCaida.detenidos === 1 ? '1 estudiante' : `${mayorCaida.detenidos} estudiantes`;
  return (
    <Alerta tipo="aviso">
      La lección donde más estudiantes se detienen es <strong>«{mayorCaida.titulo}»</strong>: {estudiantes}.
    </Alerta>
  );
}

function ContenidoPanel({ resumen }) {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <VolverAMisCursos />
        <h1 className="text-2xl font-bold text-slate-900">Panel de «{resumen.curso.titulo}»</h1>
        <Link to={`/instructor/cursos/${resumen.curso.id}/editar`} className="text-sm font-medium text-primario-700 hover:underline">
          Editar el curso
        </Link>
      </div>
      <IndicadoresCurso resumen={resumen} />
      {resumen.inscritos === 0 ? (
        <EstadoVacio titulo="Todavía no hay inscritos" descripcion="Cuando los estudiantes se inscriban, aquí verás su avance lección por lección." />
      ) : (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900">Avance por lección</h2>
          <AvisoMayorCaida mayorCaida={resumen.mayorCaida} />
          <AvancePorLeccion resumen={resumen} />
        </section>
      )}
    </div>
  );
}

export default function PanelCurso() {
  const { id } = useParams();
  const { datos, error, cargando, recargar } = useFetch(() => obtenerResumenCurso(id), [id]);

  if (cargando) return <Cargando texto="Calculando el avance..." />;
  if ([400, 403, 404].includes(error?.status)) {
    return (
      <EstadoVacio titulo="No encontramos este curso" descripcion="Puede que no exista o que no sea tuyo.">
        <VolverAMisCursos />
      </EstadoVacio>
    );
  }
  if (error) return <ErrorCarga error={error} alReintentar={recargar} />;
  return <ContenidoPanel resumen={datos} />;
}
