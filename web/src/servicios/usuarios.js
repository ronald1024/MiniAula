import { http, obtenerDatos } from './http.js';

export function obtenerPerfil() {
  return obtenerDatos(http.get('/users/me'));
}

export function actualizarPerfil(datos) {
  return obtenerDatos(http.put('/users/me', datos));
}
