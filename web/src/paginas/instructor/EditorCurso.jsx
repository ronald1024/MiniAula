import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { useFetch } from '../../hooks/useFetch.js';
import { crearCurso, editarCurso, obtenerCursoEditor } from '../../servicios/cursos.js';
import AccionesEstado from '../../componentes/cursos/AccionesEstado.jsx';
import EtiquetaEstado from '../../componentes/cursos/EtiquetaEstado.jsx';
import FormularioCurso from '../../componentes/cursos/FormularioCurso.jsx';
import EditorLecciones from '../../componentes/editorLecciones/EditorLecciones.jsx';
import Alerta from '../../componentes/ui/Alerta.jsx';
import Cargando from '../../componentes/ui/Cargando.jsx';
import ErrorCarga from '../../componentes/ui/ErrorCarga.jsx';
import EstadoVacio from '../../componentes/ui/EstadoVacio.jsx';
import Tarjeta from '../../componentes/ui/Tarjeta.jsx';
import { textoInscritos } from '../../utilidades/cursos.js';

function VolverAMisCursos() {
  return (
    <Link to="/instructor/cursos" className="text-sm font-medium text-primario-700 hover:underline">
      ← Mis cursos
    </Link>
  );
}

function NuevoCurso() {
  const navegar = useNavigate();

  async function crear(datos) {
    const curso = await crearCurso(datos);
    navegar(`/instructor/cursos/${curso.id}/editar`, {
      state: { aviso: 'El curso se creó en borrador. Agrégale lecciones para poder publicarlo.' },
    });
    return curso;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <VolverAMisCursos />
      <h1 className="text-2xl font-bold text-slate-900">Nuevo curso</h1>
      <Tarjeta>
        <FormularioCurso textoBoton="Crear curso" alGuardar={crear} />
      </Tarjeta>
    </div>
  );
}

function ContenidoEditor({ cursoInicial }) {
  const { state } = useLocation();
  const [curso, setCurso] = useState(cursoInicial);
  const actualizar = (cambios) => setCurso((anterior) => ({ ...anterior, ...cambios }));

  async function guardar(datos) {
    const guardado = await editarCurso(curso.id, datos);
    actualizar(guardado);
    return guardado;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <VolverAMisCursos />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">{curso.titulo}</h1>
            <EtiquetaEstado estado={curso.estado} />
          </div>
          <p className="text-sm text-slate-500">{textoInscritos(curso.totalInscritos)}</p>
        </div>
        <AccionesEstado key={curso.lecciones.map((leccion) => leccion.id).join()} curso={curso} alCambiar={actualizar} />
      </div>
      <Alerta tipo="info">{state?.aviso}</Alerta>
      <Tarjeta>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Datos del curso</h2>
        <FormularioCurso curso={curso} textoBoton="Guardar cambios" alGuardar={guardar} />
      </Tarjeta>
      <Tarjeta>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Lecciones</h2>
        <EditorLecciones cursoId={curso.id} lecciones={curso.lecciones} alCambiar={(lecciones) => actualizar({ lecciones })} />
      </Tarjeta>
    </div>
  );
}

function EditarCurso({ id }) {
  const { datos, error, cargando, recargar } = useFetch(() => obtenerCursoEditor(id), [id]);

  if (cargando) return <Cargando texto="Cargando el curso..." />;
  if ([400, 403, 404].includes(error?.status)) {
    return (
      <EstadoVacio titulo="No encontramos este curso" descripcion="Puede que no exista o que no sea tuyo.">
        <VolverAMisCursos />
      </EstadoVacio>
    );
  }
  if (error) return <ErrorCarga error={error} alReintentar={recargar} />;
  return <ContenidoEditor key={datos.id} cursoInicial={datos} />;
}

export default function EditorCurso() {
  const { id } = useParams();
  return id ? <EditarCurso id={id} /> : <NuevoCurso />;
}
