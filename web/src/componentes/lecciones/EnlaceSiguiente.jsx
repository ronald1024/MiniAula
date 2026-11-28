import { Link } from 'react-router';

export default function EnlaceSiguiente({ siguiente, cursoId }) {
  if (!siguiente) {
    return (
      <Link to="/estudiante/cursos" className="text-sm font-semibold text-primario-700 hover:underline">
        Volver a mis cursos
      </Link>
    );
  }
  return (
    <Link
      to={`/lecciones/${siguiente.id}`}
      state={{ cursoId }}
      className="inline-flex items-center gap-1 rounded-lg bg-primario-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primario-700"
    >
      Siguiente: {siguiente.titulo} →
    </Link>
  );
}
