const inicios = {
  estudiante: '/estudiante/cursos',
  instructor: '/instructor/cursos',
};

export function inicioPorRol(rol) {
  return inicios[rol] ?? '/';
}
