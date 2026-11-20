import { Route, Routes } from 'react-router';
import Plantilla from '../componentes/plantilla/Plantilla.jsx';
import RutaProtegida from './RutaProtegida.jsx';
import RutaPorRol from './RutaPorRol.jsx';
import RutaSoloInvitados from './RutaSoloInvitados.jsx';
import Login from '../paginas/autenticacion/Login.jsx';
import Registro from '../paginas/autenticacion/Registro.jsx';
import Perfil from '../paginas/Perfil.jsx';
import Catalogo from '../paginas/catalogo/Catalogo.jsx';
import DetalleCurso from '../paginas/catalogo/DetalleCurso.jsx';
import MisCursos from '../paginas/estudiante/MisCursos.jsx';
import VistaLeccion from '../paginas/estudiante/VistaLeccion.jsx';
import CursosInstructor from '../paginas/instructor/CursosInstructor.jsx';
import EditorCurso from '../paginas/instructor/EditorCurso.jsx';
import EditorPreguntas from '../paginas/instructor/EditorPreguntas.jsx';
import PanelCurso from '../paginas/instructor/PanelCurso.jsx';
import NoEncontrada from '../paginas/NoEncontrada.jsx';

export default function RutasApp() {
  return (
    <Routes>
      <Route element={<Plantilla />}>
        <Route index element={<Catalogo />} />
        <Route path="cursos/:id" element={<DetalleCurso />} />

        <Route element={<RutaSoloInvitados />}>
          <Route path="login" element={<Login />} />
          <Route path="registro" element={<Registro />} />
        </Route>

        <Route element={<RutaProtegida />}>
          <Route path="perfil" element={<Perfil />} />

          <Route element={<RutaPorRol rol="estudiante" />}>
            <Route path="estudiante/cursos" element={<MisCursos />} />
            <Route path="lecciones/:id" element={<VistaLeccion />} />
          </Route>

          <Route element={<RutaPorRol rol="instructor" />}>
            <Route path="instructor/cursos" element={<CursosInstructor />} />
            <Route path="instructor/cursos/nuevo" element={<EditorCurso />} />
            <Route path="instructor/cursos/:id/editar" element={<EditorCurso />} />
            <Route path="instructor/cursos/:id/panel" element={<PanelCurso />} />
            <Route path="instructor/lecciones/:id/preguntas" element={<EditorPreguntas />} />
          </Route>
        </Route>

        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}
