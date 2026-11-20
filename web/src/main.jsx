import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { ProveedorAutenticacion } from './contexto/ProveedorAutenticacion.jsx';
import RutasApp from './rutas/RutasApp.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ProveedorAutenticacion>
        <RutasApp />
      </ProveedorAutenticacion>
    </BrowserRouter>
  </StrictMode>,
);
