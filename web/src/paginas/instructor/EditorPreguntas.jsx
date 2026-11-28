import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { useFetch } from '../../hooks/useFetch.js';
import { crearPregunta, editarPregunta, eliminarPregunta, listarPreguntas } from '../../servicios/cuestionarios.js';
import Alerta from '../../componentes/ui/Alerta.jsx';
import Boton from '../../componentes/ui/Boton.jsx';
import Cargando from '../../componentes/ui/Cargando.jsx';
import EstadoVacio from '../../componentes/ui/EstadoVacio.jsx';
import Tarjeta from '../../componentes/ui/Tarjeta.jsx';
import FormularioPregunta from '../../componentes/cuestionarios/FormularioPregunta.jsx';
import TarjetaPregunta from '../../componentes/cuestionarios/TarjetaPregunta.jsx';

function ListaPreguntas({ preguntas, editandoId, setEditandoId, alGuardar, alEliminar }) {
  if (preguntas.length === 0) {
    return (
      <EstadoVacio
        titulo="Este cuestionario todavía no tiene preguntas"
        descripcion="Agrega al menos una pregunta: sin preguntas el curso no se puede publicar."
      />
    );
  }
  return (
    <ol className="space-y-4">
      {preguntas.map((pregunta, posicion) =>
        editandoId === pregunta.id ? (
          <li key={pregunta.id}>
            <Tarjeta>
              <h2 className="mb-4 text-sm font-semibold text-slate-900">Editar pregunta {posicion + 1}</h2>
              <FormularioPregunta
                pregunta={pregunta}
                alGuardar={(datos) => alGuardar(pregunta.id, datos)}
                alCancelar={() => setEditandoId(null)}
              />
            </Tarjeta>
          </li>
        ) : (
          <TarjetaPregunta
            key={pregunta.id}
            pregunta={pregunta}
            numero={posicion + 1}
            alEditar={() => setEditandoId(pregunta.id)}
            alEliminar={() => alEliminar(pregunta.id)}
          />
        ),
      )}
    </ol>
  );
}

function EnlaceVolver() {
  const ubicacion = useLocation();
  const navegar = useNavigate();
  const clase = 'text-sm font-semibold text-primario-700 hover:underline';
  if (ubicacion.key === 'default') {
    return (
      <Link to="/instructor/cursos" className={clase}>
        ← Mis cursos
      </Link>
    );
  }
  return (
    <button type="button" onClick={() => navegar(-1)} className={clase}>
      ← Volver al curso
    </button>
  );
}

export default function EditorPreguntas() {
  const { id } = useParams();
  const leccionId = Number(id);
  const preguntas = useFetch(() => listarPreguntas(leccionId), [leccionId]);
  const [editandoId, setEditandoId] = useState(null);
  const [versionFormulario, setVersionFormulario] = useState(0);

  async function agregar(datos) {
    await crearPregunta(leccionId, datos);
    setVersionFormulario((version) => version + 1);
    preguntas.recargar();
  }

  async function guardar(preguntaId, datos) {
    await editarPregunta(preguntaId, datos);
    setEditandoId(null);
    preguntas.recargar();
  }

  async function quitar(preguntaId) {
    await eliminarPregunta(preguntaId);
    preguntas.recargar();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <EnlaceVolver />
        <h1 className="mt-2 text-2xl font-bold text-slate-900">Preguntas del cuestionario</h1>
        <p className="mt-1 text-sm text-slate-500">
          Preguntas de opción múltiple. La opción correcta solo la ves tú: a los estudiantes nunca les llega.
        </p>
      </div>

      {preguntas.cargando && !preguntas.datos && <Cargando texto="Cargando preguntas..." />}
      {preguntas.error && (
        <div className="space-y-3">
          <Alerta>{preguntas.error.message}</Alerta>
          <Boton variante="secundario" onClick={preguntas.recargar}>
            Reintentar
          </Boton>
        </div>
      )}
      {preguntas.datos && !preguntas.error && (
        <>
          <ListaPreguntas
            preguntas={preguntas.datos}
            editandoId={editandoId}
            setEditandoId={setEditandoId}
            alGuardar={guardar}
            alEliminar={quitar}
          />
          <Tarjeta>
            <h2 className="mb-4 text-lg font-semibold text-slate-900">Nueva pregunta</h2>
            <FormularioPregunta key={versionFormulario} alGuardar={agregar} />
          </Tarjeta>
        </>
      )}
    </div>
  );
}
