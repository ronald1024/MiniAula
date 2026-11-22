import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { useAuth } from '../../hooks/useAuth.js';

const enlacesPorRol = {
  estudiante: [{ ruta: '/estudiante/cursos', texto: 'Mis cursos' }],
  instructor: [{ ruta: '/instructor/cursos', texto: 'Mis cursos' }],
};

function claseEnlace({ isActive }) {
  const base = 'block rounded-lg px-3 py-2 text-sm font-medium transition';
  return isActive ? `${base} bg-primario-50 text-primario-700` : `${base} text-slate-600 hover:bg-slate-100`;
}

function Enlaces({ alNavegar }) {
  const { usuario, estaAutenticado, cerrarSesion } = useAuth();
  const navegar = useNavigate();

  function salir() {
    cerrarSesion();
    alNavegar();
    navegar('/');
  }

  const enlaces = [{ ruta: '/', texto: 'Catálogo' }, ...(enlacesPorRol[usuario?.rol] ?? [])];

  return (
    <>
      {enlaces.map((enlace) => (
        <NavLink key={enlace.ruta} to={enlace.ruta} end className={claseEnlace} onClick={alNavegar}>
          {enlace.texto}
        </NavLink>
      ))}
      {estaAutenticado ? (
        <>
          <NavLink to="/perfil" className={claseEnlace} onClick={alNavegar}>
            {usuario?.nombre ?? 'Perfil'}
          </NavLink>
          <button type="button" onClick={salir} className="block rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-600 hover:bg-slate-100">
            Cerrar sesión
          </button>
        </>
      ) : (
        <>
          <NavLink to="/login" className={claseEnlace} onClick={alNavegar}>
            Iniciar sesión
          </NavLink>
          <NavLink to="/registro" className={claseEnlace} onClick={alNavegar}>
            Registrarse
          </NavLink>
        </>
      )}
    </>
  );
}

export default function Encabezado() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-primario-700" onClick={cerrarMenu}>
          <img src="/favicon.svg" alt="" className="size-7" />
          MiniAula
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          <Enlaces alNavegar={cerrarMenu} />
        </nav>
        <button
          type="button"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-expanded={menuAbierto}
          aria-controls="menuMovil"
          aria-label="Abrir menú"
          onClick={() => setMenuAbierto((abierto) => !abierto)}
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" d={menuAbierto ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
      </div>
      {menuAbierto && (
        <nav id="menuMovil" className="space-y-1 border-t border-slate-200 px-4 py-3 md:hidden" aria-label="Principal">
          <Enlaces alNavegar={cerrarMenu} />
        </nav>
      )}
    </header>
  );
}
