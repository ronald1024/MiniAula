import { http, obtenerDatos } from './http.js';

function rutaCurso(id) {
  return `/cursos/${encodeURIComponent(id)}`;
}

function quitarVacios(filtros) {
  return Object.fromEntries(Object.entries(filtros).filter(([, valor]) => valor !== '' && valor != null));
}

export function listarCategorias() {
  return obtenerDatos(http.get('/categorias'));
}

export async function listarCatalogo(filtros) {
  const respuesta = await http.get('/cursos', { params: quitarVacios(filtros) });
  return { cursos: respuesta.data.data, meta: respuesta.data.meta };
}

export function obtenerCurso(id) {
  return obtenerDatos(http.get(rutaCurso(id)));
}

export function crearCurso(datos) {
  return obtenerDatos(http.post('/cursos', datos));
}

export function editarCurso(id, datos) {
  return obtenerDatos(http.put(rutaCurso(id), datos));
}

export function eliminarCurso(id) {
  return http.delete(rutaCurso(id));
}

export function cambiarEstadoCurso(id, estado) {
  return obtenerDatos(http.patch(`${rutaCurso(id)}/estado`, { estado }));
}

export function listarCursosInstructor() {
  return obtenerDatos(http.get('/instructor/cursos'));
}

export function obtenerCursoEditor(id) {
  return obtenerDatos(http.get(`/instructor${rutaCurso(id)}`));
}
