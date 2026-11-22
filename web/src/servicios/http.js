import axios from 'axios';
import { leerToken } from '../utilidades/sesionGuardada.js';

const rutasDeAcceso = ['/auth/login', '/auth/register'];

let alExpirarSesion = () => {};

export function registrarCierreDeSesion(funcion) {
  alExpirarSesion = funcion;
}

export class ErrorApi extends Error {
  constructor({ status, code, message, details }) {
    super(message);
    this.name = 'ErrorApi';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { 'Content-Type': 'application/json' },
});

http.interceptors.request.use((configuracion) => {
  const token = leerToken();
  if (token) configuracion.headers.Authorization = `Bearer ${token}`;
  return configuracion;
});

function crearErrorApi(error) {
  const respuesta = error.response;
  const cuerpo = respuesta?.data?.error;
  return new ErrorApi({
    status: respuesta?.status ?? 0,
    code: cuerpo?.code ?? 'SIN_CONEXION',
    message: cuerpo?.message ?? 'No se pudo conectar con el servidor',
    details: cuerpo?.details ?? null,
  });
}

function esRutaDeAcceso(url = '') {
  return rutasDeAcceso.some((ruta) => url.startsWith(ruta));
}

http.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    const errorApi = crearErrorApi(error);
    if (errorApi.status === 401 && !esRutaDeAcceso(error.config?.url)) alExpirarSesion();
    return Promise.reject(errorApi);
  },
);

export async function obtenerDatos(peticion) {
  const respuesta = await peticion;
  return respuesta.data.data;
}
