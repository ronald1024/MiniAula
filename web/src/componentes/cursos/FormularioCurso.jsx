import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCategorias } from '../../hooks/useCategorias.js';
import { esquemaCurso } from '../../esquemas/cursos.js';
import { mostrarErroresApi } from '../../utilidades/erroresApi.js';
import { nombresNivel } from '../../utilidades/cursos.js';
import Alerta from '../ui/Alerta.jsx';
import Boton from '../ui/Boton.jsx';
import Campo from '../ui/Campo.jsx';

function valoresDelCurso(curso) {
  return {
    titulo: curso?.titulo ?? '',
    descripcion: curso?.descripcion ?? '',
    categoria: curso?.categoria ?? '',
    nivel: curso?.nivel ?? '',
    portadaUrl: curso?.portadaUrl ?? '',
  };
}

export default function FormularioCurso({ curso, textoBoton, alGuardar }) {
  const { categorias } = useCategorias();
  const [mensajes, setMensajes] = useState({ error: null, exito: null });
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({ resolver: zodResolver(esquemaCurso), defaultValues: valoresDelCurso(curso) });

  async function enviar(datos) {
    setMensajes({ error: null, exito: null });
    try {
      const guardado = await alGuardar(datos);
      reset(valoresDelCurso(guardado));
      setMensajes({ error: null, exito: 'Los cambios se guardaron.' });
    } catch (error) {
      setMensajes({ error: mostrarErroresApi(error, setError), exito: null });
    }
  }

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate className="space-y-4">
      <Alerta>{mensajes.error}</Alerta>
      <Alerta tipo="exito">{mensajes.exito}</Alerta>
      <Campo id="titulo" etiqueta="Título" maxLength={150} error={errors.titulo} {...register('titulo')} />
      <Campo
        id="descripcion"
        etiqueta="Descripción"
        como="textarea"
        rows={5}
        maxLength={2000}
        error={errors.descripcion}
        {...register('descripcion')}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Campo
          key={categorias.length}
          id="categoria"
          etiqueta="Categoría"
          como="select"
          error={errors.categoria}
          {...register('categoria')}
        >
          <option value="">Elige una categoría</option>
          {categorias.map((categoria) => (
            <option key={categoria.valor} value={categoria.valor}>
              {categoria.etiqueta}
            </option>
          ))}
        </Campo>
        <Campo id="nivel" etiqueta="Nivel" como="select" error={errors.nivel} {...register('nivel')}>
          <option value="">Elige un nivel</option>
          {Object.entries(nombresNivel).map(([valor, nombre]) => (
            <option key={valor} value={valor}>
              {nombre}
            </option>
          ))}
        </Campo>
      </div>
      <Campo
        id="portadaUrl"
        etiqueta="URL de la portada (opcional)"
        type="url"
        placeholder="https://..."
        ayuda="Si la dejas vacía se muestra un recuadro gris."
        error={errors.portadaUrl}
        {...register('portadaUrl')}
      />
      <Boton type="submit" cargando={isSubmitting} disabled={Boolean(curso) && !isDirty}>
        {textoBoton}
      </Boton>
    </form>
  );
}
