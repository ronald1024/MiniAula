import { Outlet } from 'react-router';
import Encabezado from './Encabezado.jsx';

export default function Plantilla() {
  return (
    <div className="flex min-h-screen flex-col">
      <Encabezado />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        MiniAula · Ingeniería Web 2
      </footer>
    </div>
  );
}
