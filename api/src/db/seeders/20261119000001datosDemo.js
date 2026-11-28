const bcrypt = require('bcryptjs');

const passwordDemo = 'Secreta123';

function usuarios(ahora) {
  const passwordHash = bcrypt.hashSync(passwordDemo, 10);
  const lista = [
    [1, 'Ana Pérez', 'ana@miniaula.test', 'instructor'],
    [2, 'Carlos Ruiz', 'carlos@miniaula.test', 'instructor'],
    [3, 'Lucía Gómez', 'lucia@miniaula.test', 'estudiante'],
    [4, 'Mateo Díaz', 'mateo@miniaula.test', 'estudiante'],
    [5, 'Sofía Torres', 'sofia@miniaula.test', 'estudiante'],
  ];
  return lista.map(([id, nombre, email, rol]) => ({
    id,
    nombre,
    email,
    passwordHash,
    rol,
    creadoEn: ahora,
    actualizadoEn: ahora,
  }));
}

function cursos(ahora) {
  const lista = [
    [1, 'Node.js desde cero', 'Aprende a crear APIs REST con Node.js y Express, paso a paso.', 'programacion', 'basico', 'publicado', 1],
    [2, 'Diseño de interfaces', 'Principios de diseño visual para crear pantallas claras y usables.', 'diseno', 'basico', 'publicado', 2],
    [3, 'Inglés para programadores', 'Vocabulario y lectura técnica en inglés para el día a día del desarrollo.', 'idiomas', 'intermedio', 'publicado', 2],
    [4, 'SQL práctico', 'Consultas, uniones y agregaciones con ejemplos reales.', 'datos', 'intermedio', 'borrador', 1],
  ];
  return lista.map(([id, titulo, descripcion, categoria, nivel, estado, instructorId], posicion) => ({
    id,
    titulo,
    descripcion,
    categoria,
    nivel,
    estado,
    portadaUrl: null,
    instructorId,
    creadoEn: new Date(ahora.getTime() - (lista.length - posicion) * 60000),
    actualizadoEn: ahora,
  }));
}

function contenido(id, cursoId, orden, titulo, texto, videoUrl = null) {
  return { id, cursoId, orden, titulo, tipo: 'contenido', contenido: texto, videoUrl, notaMinima: null };
}

function cuestionario(id, cursoId, orden, titulo, notaMinima) {
  return { id, cursoId, orden, titulo, tipo: 'cuestionario', contenido: null, videoUrl: null, notaMinima };
}

function lecciones(ahora) {
  const lista = [
    contenido(1, 1, 1, 'Introducción', 'Qué es Node.js y para qué sirve.', 'https://www.youtube.com/watch?v=TlB_eWDSMt4'),
    contenido(2, 1, 2, 'Instalar Node', 'Cómo instalar Node.js y npm en tu computadora.'),
    cuestionario(3, 1, 3, 'Cuestionario 1', 70),
    contenido(4, 1, 4, 'Express básico', 'Crear un servidor con Express y definir rutas.'),
    cuestionario(5, 1, 5, 'Cuestionario final', 70),
    contenido(6, 2, 1, 'Qué es el diseño de interfaces', 'Conceptos básicos de interfaz y experiencia de usuario.'),
    contenido(7, 2, 2, 'Color y tipografía', 'Cómo elegir una paleta de colores y una tipografía legible.'),
    cuestionario(8, 2, 3, 'Cuestionario de fundamentos', 60),
    contenido(9, 2, 4, 'Jerarquía visual', 'Tamaño, contraste y espacio para guiar la mirada.'),
    contenido(10, 2, 5, 'Diseño responsivo', 'Pantallas que se adaptan desde 375 px hasta escritorio.'),
    contenido(11, 3, 1, 'Leer documentación', 'Vocabulario frecuente en la documentación técnica.'),
    contenido(12, 3, 2, 'Mensajes de error', 'Cómo entender los mensajes de error en inglés.'),
    contenido(13, 3, 3, 'Escribir commits', 'Verbos y estructura para mensajes de commit claros.'),
    contenido(14, 3, 4, 'Reuniones técnicas', 'Frases útiles para explicar un problema en una reunión.'),
    cuestionario(15, 3, 5, 'Cuestionario de vocabulario', 70),
    contenido(16, 4, 1, 'Consultas SELECT', 'Elegir columnas, filtrar con WHERE y ordenar.'),
    contenido(17, 4, 2, 'Uniones con JOIN', 'Combinar datos de varias tablas.'),
  ];
  return lista.map((leccion) => ({ ...leccion, creadoEn: ahora, actualizadoEn: ahora }));
}

function preguntas(ahora) {
  const lista = [
    [1, 3, '¿Qué es Node.js?', ['Un navegador', 'Un entorno para ejecutar JavaScript en el servidor', 'Una base de datos'], 1],
    [2, 3, '¿Qué comando instala un paquete?', ['npm install', 'node install', 'npm run'], 0],
    [3, 3, '¿Qué archivo describe un proyecto de Node?', ['index.html', 'package.json', 'node.config'], 1],
    [4, 5, '¿Qué método HTTP crea un recurso?', ['GET', 'POST', 'DELETE'], 1],
    [5, 5, '¿Qué código indica un recurso creado?', ['200 OK', '201 Created', '404 Not Found'], 1],
    [6, 5, '¿Qué función de Express define una ruta GET?', ['app.get', 'app.route', 'app.fetch'], 0],
    [7, 8, '¿Qué mejora un buen contraste?', ['La legibilidad', 'El peso de la página', 'La velocidad'], 0],
    [8, 8, '¿Cuántas tipografías conviene usar en una interfaz?', ['Una o dos', 'Cinco', 'Todas las que se pueda'], 0],
    [9, 8, '¿Qué es la jerarquía visual?', ['El orden en que se lee la información', 'Una paleta de colores', 'Un tipo de letra'], 0],
    [10, 15, '¿Qué significa "deprecated"?', ['Obsoleto', 'Nuevo', 'Rápido'], 0],
    [11, 15, '¿Qué significa "to fetch"?', ['Borrar', 'Obtener', 'Guardar'], 1],
    [12, 15, '¿Qué significa "issue" en GitHub?', ['Un problema o tarea', 'Una rama', 'Un commit'], 0],
  ];
  return lista.map(([id, leccionId, enunciado, opciones, indiceCorrecto]) => ({
    id,
    leccionId,
    enunciado,
    opciones: JSON.stringify(opciones),
    indiceCorrecto,
    creadoEn: ahora,
    actualizadoEn: ahora,
  }));
}

function inscripciones(ahora) {
  const lista = [
    [1, 3, 1, false],
    [2, 4, 1, false],
    [3, 5, 1, false],
    [4, 4, 2, true],
    [5, 5, 2, false],
    [6, 3, 3, false],
  ];
  return lista.map(([id, estudianteId, cursoId, completado]) => ({
    id,
    estudianteId,
    cursoId,
    completado,
    fechaInscripcion: ahora,
  }));
}

function progresos(ahora) {
  const lista = [
    [1, 1, true, 0, null],
    [1, 2, true, 0, null],
    [2, 1, true, 0, null],
    [2, 2, true, 0, null],
    [2, 3, true, 1, 100],
    [2, 4, true, 0, null],
    [3, 1, true, 0, null],
    [4, 6, true, 0, null],
    [4, 7, true, 0, null],
    [4, 8, true, 2, 67],
    [4, 9, true, 0, null],
    [4, 10, true, 0, null],
    [5, 6, true, 0, null],
    [5, 7, true, 0, null],
    [5, 8, false, 3, 33],
  ];
  return lista.map(([inscripcionId, leccionId, completada, intentos, mejorNota], posicion) => ({
    id: posicion + 1,
    inscripcionId,
    leccionId,
    completada,
    intentos,
    mejorNota,
    actualizadoEn: ahora,
  }));
}

module.exports = {
  async up(queryInterface) {
    const ahora = new Date();
    await queryInterface.bulkInsert('usuarios', usuarios(ahora));
    await queryInterface.bulkInsert('cursos', cursos(ahora));
    await queryInterface.bulkInsert('lecciones', lecciones(ahora));
    await queryInterface.bulkInsert('preguntas', preguntas(ahora));
    await queryInterface.bulkInsert('inscripciones', inscripciones(ahora));
    await queryInterface.bulkInsert('progresos', progresos(ahora));
  },

  async down(queryInterface) {
    for (const tabla of ['progresos', 'inscripciones', 'preguntas', 'lecciones', 'cursos', 'usuarios']) {
      await queryInterface.bulkDelete(tabla, null, {});
    }
  },
};
