import { http, obtenerDatos } from './http.js';

export function iniciarSesion(credenciales) {
  return obtenerDatos(http.post('/auth/login', credenciales));
}

export function registrarse(datos) {
  return obtenerDatos(http.post('/auth/register', datos));
}
