const clave = 'miniaulaSesion';

export function leerSesion() {
  try {
    const texto = localStorage.getItem(clave);
    return texto ? JSON.parse(texto) : null;
  } catch {
    return null;
  }
}

export function guardarSesion(sesion) {
  try {
    localStorage.setItem(clave, JSON.stringify(sesion));
  } catch {
    return;
  }
}

export function borrarSesion() {
  try {
    localStorage.removeItem(clave);
  } catch {
    return;
  }
}

export function leerToken() {
  return leerSesion()?.token ?? null;
}
