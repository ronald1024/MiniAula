# Contrato de API — MiniAula

> **Versión 0.1 — borrador para revisar juntos en la Fase 0.**
> Este documento es la fuente de verdad entre A y B: si un endpoint cambia, se cambia aquí primero (en una rama y con PR, como todo lo demás) y después en el código y en Postman.

---

## 1. Convenciones

| Tema | Regla |
|---|---|
| URL base | `http://localhost:3000/api` (el frontend la lee de `VITE_API_URL`) |
| Formato | JSON UTF-8, header `Content-Type: application/json` |
| Autenticación | Header `Authorization: Bearer <token>`. El JWT lleva `{ sub: idUsuario, rol }` y expira según `JWT_EXPIRES_IN` (sugerido `8h`) |
| Nombres | Campos en camelCase y en español, igual que el modelo de datos |
| IDs y fechas | IDs enteros; fechas en ISO 8601 UTC (`2026-11-12T15:00:00.000Z`) |
| Respuesta exitosa | Siempre `{ "data": ... }` |
| Lista paginada | `{ "data": [...], "meta": { "page", "limit", "total", "totalPaginas" } }` |
| Eliminación | `204` sin cuerpo |
| Error | `{ "error": { "code", "message", "details" } }` (ver sección 4) |
| Paginación | `page` ≥ 1 (por defecto 1) y `limit` entre 1 y 50 (por defecto 9) |

### Niveles de acceso

| Acceso | Significa |
|---|---|
| **Público** | Sin token |
| **Autenticado** | Cualquier usuario con token válido |
| **Estudiante** / **Instructor** | Token válido con ese rol |
| **Dueño** | Instructor dueño del curso al que pertenece el recurso (RN-07) |
| **Inscrito** | Estudiante inscrito en el curso al que pertenece la lección (RT-B03) |

### Cuándo usar cada código HTTP

| Código | Cuándo |
|---|---|
| 200 | Lectura o actualización correcta |
| 201 | Se creó algo: usuario, curso, lección, pregunta, inscripción o intento |
| 204 | Se eliminó algo |
| 400 | **La forma de los datos está mal**: falta un campo, tipo incorrecto, valor fuera de rango (falla el esquema de Zod en body, params o query) |
| 401 | Sin token, token inválido o expirado, o credenciales incorrectas en el login |
| 403 | Rol incorrecto, no es dueño, no está inscrito, **lección bloqueada** o **sin intentos** |
| 404 | No existe, o no es visible (por ejemplo, un curso en borrador para el público) |
| 409 | Choca con algo que ya existe: email en uso, **inscripción duplicada**, curso con inscritos |
| 422 | **Los datos tienen buena forma, pero la regla de negocio no lo permite**: publicar sin lecciones, transición de estado inválida, etc. |
| 429 | Demasiados intentos de login (rate limit) |
| 500 | Error inesperado del servidor |

---

## 2. Objetos que se repiten

**Usuario** (nunca incluye `passwordHash`)
```json
{ "id": 1, "nombre": "Ana Pérez", "email": "ana@miniaula.test", "rol": "instructor", "creadoEn": "2026-11-12T15:00:00.000Z" }
```

**Curso** (vista del dueño)
```json
{
  "id": 1, "titulo": "Node.js desde cero", "descripcion": "Aprende a crear APIs REST con Node.js y Express.",
  "categoria": "programacion", "nivel": "basico", "portadaUrl": null, "estado": "borrador",
  "instructorId": 1, "creadoEn": "2026-11-12T15:00:00.000Z", "actualizadoEn": "2026-11-12T15:00:00.000Z"
}
```

**CursoResumen** (tarjeta del catálogo)
```json
{
  "id": 1, "titulo": "Node.js desde cero", "descripcion": "Aprende a crear APIs REST con Node.js y Express.",
  "categoria": "programacion", "nivel": "basico", "portadaUrl": null,
  "instructor": { "id": 1, "nombre": "Ana Pérez" }, "totalLecciones": 5
}
```

**Leccion** (vista del dueño)
```json
{ "id": 3, "cursoId": 1, "titulo": "Express básico", "tipo": "contenido", "orden": 3, "contenido": "Texto de la lección...", "videoUrl": "https://www.youtube.com/watch?v=xxxx", "notaMinima": null }
```

**ProgresoCurso** (se devuelve después de completar una lección o rendir un intento)
```json
{ "completadas": 3, "total": 5, "porcentaje": 60, "cursoCompletado": false }
```

**Valores fijos**
- `rol`: `estudiante` · `instructor`
- `nivel`: `basico` · `intermedio` · `avanzado`
- `estado` del curso: `borrador` · `publicado` · `archivado`
- `tipo` de lección: `contenido` · `cuestionario`
- `categoria`: el valor (slug) que devuelve `GET /categorias`, por ejemplo `programacion`

---

## 3. Endpoints

### Resumen

| # | Método | Ruta | Acceso | Resp. | Nota |
|---|---|---|---|---|---|
| 1 | POST | `/auth/register` | Público | A | |
| 2 | POST | `/auth/login` | Público | A | Rate limit |
| 3 | GET | `/users/me` | Autenticado | A | |
| 4 | PUT | `/users/me` | Autenticado | A | |
| 5 | GET | `/categorias` | Público | A | **Extra** |
| 6 | GET | `/cursos` | Público | A | Solo publicados |
| 7 | GET | `/cursos/:id` | Público | A | Sin contenido |
| 8 | POST | `/cursos` | Instructor | A | |
| 9 | PUT | `/cursos/:id` | Dueño | A | |
| 10 | DELETE | `/cursos/:id` | Dueño | A | |
| 11 | PATCH | `/cursos/:id/estado` | Dueño | A | |
| 12 | GET | `/instructor/cursos` | Instructor | A | |
| 13 | GET | `/instructor/cursos/:id` | Dueño | A | **Extra** |
| 14 | POST | `/cursos/:id/lecciones` | Dueño | A | |
| 15 | PUT | `/lecciones/:id` | Dueño | A | |
| 16 | DELETE | `/lecciones/:id` | Dueño | A | |
| 17 | PATCH | `/cursos/:id/lecciones/orden` | Dueño | A | |
| 18 | GET | `/instructor/cursos/:id/resumen` | Dueño | A | Panel |
| 19 | POST | `/cursos/:id/inscripcion` | Estudiante | B | |
| 20 | GET | `/inscripciones/mias` | Estudiante | B | |
| 21 | GET | `/cursos/:id/progreso` | Inscrito | B | |
| 22 | GET | `/lecciones/:id` | Inscrito | B | 403 si está bloqueada |
| 23 | POST | `/lecciones/:id/completar` | Inscrito | B | |
| 24 | POST | `/lecciones/:id/intentos` | Inscrito | B | |
| 25 | GET | `/instructor/lecciones/:id/preguntas` | Dueño | B | **Extra** |
| 26 | POST | `/lecciones/:id/preguntas` | Dueño | B | |
| 27 | PUT | `/preguntas/:id` | Dueño | B | |
| 28 | DELETE | `/preguntas/:id` | Dueño | B | |

Los 25 endpoints mínimos del PDF están todos. Los 3 marcados como **Extra** hacen falta para el frontend y se justifican en el README.

---

### 3.1 Autenticación y perfil — A

#### 1. `POST /auth/register` · Público
```json
{ "nombre": "Juan Pérez", "email": "juan@miniaula.test", "password": "Secreta123", "rol": "estudiante" }
```
- `nombre`: 2 a 100 caracteres.
- `email`: válido, máximo 150; se guarda en minúsculas.
- `password`: 8 a 72 caracteres, al menos una letra y un número (72 es el límite de bcrypt).
- `rol`: `estudiante` o `instructor`.

**201**: devuelve el token para que el usuario quede logueado al registrarse.
```json
{ "data": { "token": "eyJhbGciOiJIUzI1NiIs...", "usuario": { "id": 7, "nombre": "Juan Pérez", "email": "juan@miniaula.test", "rol": "estudiante", "creadoEn": "..." } } }
```
**Errores:** 400 `VALIDATION_ERROR` · 409 `EMAIL_EN_USO`

#### 2. `POST /auth/login` · Público · rate limit de 5 intentos cada 15 minutos por IP
```json
{ "email": "juan@miniaula.test", "password": "Secreta123" }
```
**200**: igual que el registro, `{ "data": { "token", "usuario" } }`.

**Errores:** 400 `VALIDATION_ERROR` · 401 `CREDENCIALES_INVALIDAS` (el mismo mensaje si el email no existe o si la contraseña está mal) · 429 `DEMASIADOS_INTENTOS`

> **Cerrar sesión (RF-02)** no tiene endpoint: el JWT no guarda estado en el servidor, así que el frontend borra el token y el usuario del Context y del `localStorage`.

#### 3. `GET /users/me` · Autenticado
**200**: `{ "data": Usuario }` · **Errores:** 401

#### 4. `PUT /users/me` · Autenticado
Todos los campos son opcionales, pero debe venir al menos uno:
```json
{ "nombre": "Juan P.", "email": "juanp@miniaula.test", "passwordActual": "Secreta123", "passwordNueva": "Nueva4567" }
```
- `passwordNueva` exige `passwordActual`.
- `rol` no se puede editar: si viene en el body, responde 400.

**200**: `{ "data": Usuario }`

**Errores:** 400 `VALIDATION_ERROR` · 409 `EMAIL_EN_USO` · 422 `PASSWORD_ACTUAL_INCORRECTA`

> Se usa **422 y no 401** para la contraseña actual incorrecta, porque el interceptor del frontend cierra la sesión ante cualquier 401.

---

### 3.2 Cursos — A

#### 5. `GET /categorias` · Público · *Extra*
Una sola lista para el backend (validación) y el frontend (filtros y selects), así no se duplica.

**200**
```json
{ "data": [ { "valor": "programacion", "etiqueta": "Programación" }, { "valor": "diseno", "etiqueta": "Diseño" }, { "valor": "idiomas", "etiqueta": "Idiomas" } ] }
```

#### 6. `GET /cursos?q=&categoria=&page=&limit=` · Público
- `q`: busca en el título, sin distinguir mayúsculas; máximo 100 caracteres.
- `categoria`: un `valor` de `/categorias`.
- Solo devuelve cursos **publicados** (RN-05), ordenados del más reciente al más antiguo.

**200**
```json
{
  "data": [ { "id": 1, "titulo": "Node.js desde cero", "descripcion": "...", "categoria": "programacion", "nivel": "basico", "portadaUrl": null, "instructor": { "id": 1, "nombre": "Ana Pérez" }, "totalLecciones": 5 } ],
  "meta": { "page": 1, "limit": 9, "total": 3, "totalPaginas": 1 }
}
```
Si no hay resultados responde **200 con `data: []`**, no 404, para que el frontend muestre el estado de lista vacía.

**Errores:** 400 `VALIDATION_ERROR`

#### 7. `GET /cursos/:id` · Público
Si llega un token de estudiante, agrega el campo `inscrito` para que la pantalla sepa si mostrar "Inscribirme" o "Continuar".

**200**: temario **sin** contenido, video ni preguntas (RF-05).
```json
{
  "data": {
    "id": 1, "titulo": "Node.js desde cero", "descripcion": "...", "categoria": "programacion", "nivel": "basico",
    "portadaUrl": null, "instructor": { "id": 1, "nombre": "Ana Pérez" }, "totalLecciones": 5, "inscrito": false,
    "lecciones": [
      { "id": 1, "titulo": "Introducción", "tipo": "contenido", "orden": 1 },
      { "id": 4, "titulo": "Cuestionario 1", "tipo": "cuestionario", "orden": 4 }
    ]
  }
}
```
**Errores:** 404 `CURSO_NO_ENCONTRADO` (no existe o no está publicado)

#### 8. `POST /cursos` · Instructor
```json
{ "titulo": "Node.js desde cero", "descripcion": "Aprende a crear APIs REST con Node.js y Express.", "categoria": "programacion", "nivel": "basico", "portadaUrl": null }
```
- `titulo`: 3 a 150 caracteres.
- `descripcion`: 10 a 2000 caracteres.
- `categoria`: un valor de la lista.
- `nivel`: un valor del enum.
- `portadaUrl`: una URL válida o `null`.

**201**: `{ "data": Curso }`, siempre con `estado: "borrador"` (RF-06).

**Errores:** 400 · 401 · 403 `ROL_NO_PERMITIDO`

#### 9. `PUT /cursos/:id` · Dueño
El mismo body que al crear, completo. El estado **no** se cambia aquí.

**200**: `{ "data": Curso }`

**Errores:** 400 · 403 `NO_ES_DUENO` · 404 `CURSO_NO_ENCONTRADO`

#### 10. `DELETE /cursos/:id` · Dueño
**204**. Borra también sus lecciones y preguntas.

**Errores:** 403 `NO_ES_DUENO` · 404 · 409 `CURSO_CON_INSCRITOS` (RN-06: si tiene inscritos, solo se puede archivar)

#### 11. `PATCH /cursos/:id/estado` · Dueño
```json
{ "estado": "publicado" }
```
- **Transiciones permitidas:** borrador → publicado, publicado → archivado, archivado → publicado. Cualquier otra responde 422 `TRANSICION_INVALIDA`.
- **Para publicar** el curso necesita al menos 1 lección (422 `CURSO_SIN_LECCIONES`, RN-05). Además, cada cuestionario necesita al menos 1 pregunta (422 `CUESTIONARIO_SIN_PREGUNTAS`, con las lecciones afectadas en `details` como `[{ "leccionId": 4, "titulo": "Cuestionario 1" }]`), para que ningún estudiante quede trabado en un cuestionario vacío.
- **Un curso archivado** sale del catálogo y no acepta inscripciones nuevas, pero los ya inscritos siguen accediendo.

**200**: `{ "data": Curso }`

**Errores:** 400 · 403 · 404 · 422

#### 12. `GET /instructor/cursos` · Instructor
Todos los cursos del instructor, en cualquier estado.

**200**
```json
{ "data": [ { "id": 1, "titulo": "Node.js desde cero", "estado": "publicado", "categoria": "programacion", "nivel": "basico", "portadaUrl": null, "totalLecciones": 5, "totalInscritos": 48, "actualizadoEn": "..." } ] }
```

#### 13. `GET /instructor/cursos/:id` · Dueño · *Extra*
Alimenta el editor del curso: devuelve el curso con sus lecciones completas, sin importar el estado.

**200**
```json
{
  "data": {
    "id": 1, "titulo": "...", "descripcion": "...", "categoria": "programacion", "nivel": "basico", "portadaUrl": null,
    "estado": "borrador", "totalInscritos": 0,
    "lecciones": [
      { "id": 3, "titulo": "Express básico", "tipo": "contenido", "orden": 3, "contenido": "...", "videoUrl": "https://...", "notaMinima": null, "totalPreguntas": 0 },
      { "id": 4, "titulo": "Cuestionario 1", "tipo": "cuestionario", "orden": 4, "contenido": null, "videoUrl": null, "notaMinima": 70, "totalPreguntas": 5 }
    ]
  }
}
```
**Errores:** 403 `NO_ES_DUENO` · 404

---

### 3.3 Lecciones (instructor) — A

#### 14. `POST /cursos/:id/lecciones` · Dueño
Lección de **contenido**:
```json
{ "tipo": "contenido", "titulo": "Express básico", "contenido": "Texto de la lección...", "videoUrl": "https://www.youtube.com/watch?v=xxxx" }
```
Lección de **cuestionario**:
```json
{ "tipo": "cuestionario", "titulo": "Cuestionario 1", "notaMinima": 70 }
```
Se valida con una unión de Zod discriminada por `tipo`:
- **contenido:** `titulo` de 3 a 150 caracteres; `contenido` de hasta 20000 caracteres y `videoUrl` como URL, los dos opcionales pero **al menos uno**; `notaMinima` no se permite.
- **cuestionario:** `titulo` de 3 a 150 caracteres; `notaMinima` entero de 1 a 100; `contenido` y `videoUrl` no se permiten.
- `orden` lo asigna el servidor al final de la lista.
- Se recalcula `completado` de las inscripciones del curso: quien había terminado el curso deja de tenerlo completo hasta hacer la lección nueva.

**201**: `{ "data": Leccion }`

**Errores:** 400 · 403 `NO_ES_DUENO` · 404 `CURSO_NO_ENCONTRADO`

#### 15. `PUT /lecciones/:id` · Dueño
El mismo body que al crear, **sin `tipo`**: el tipo no se puede cambiar, y si viene responde 400. Reemplaza la lección completa: en una de contenido, el campo `contenido` o `videoUrl` que no se envía queda en `null`.

**200**: `{ "data": Leccion }`

**Errores:** 400 · 403 · 404 `LECCION_NO_ENCONTRADA`

#### 16. `DELETE /lecciones/:id` · Dueño
**204**. Al borrar:
- se borran en cascada sus preguntas y el progreso de esa lección;
- se **reenumera el `orden`** de las lecciones restantes (1, 2, 3…) dentro de una transacción;
- se recalcula `completado` de las inscripciones del curso.

**Errores:** 403 · 404 · 422 `CURSO_SIN_LECCIONES` (si el curso está publicado y esta es su única lección)

#### 17. `PATCH /cursos/:id/lecciones/orden` · Dueño
```json
{ "leccionIds": [1, 2, 4, 3, 5] }
```
Debe traer **exactamente** todos los IDs del curso, sin repetir y sin faltar ninguno. Si no, responde 422 `ORDEN_INVALIDO`. El nuevo orden se guarda en una transacción.

**200**
```json
{ "data": [ { "id": 1, "titulo": "Introducción", "tipo": "contenido", "orden": 1 }, { "id": 2, "titulo": "Instalar Node", "tipo": "contenido", "orden": 2 } ] }
```
**Errores:** 400 · 403 · 404 · 422 `ORDEN_INVALIDO`

---

### 3.4 Panel del instructor — A

#### 18. `GET /instructor/cursos/:id/resumen` · Dueño
**200**
```json
{
  "data": {
    "curso": { "id": 1, "titulo": "Node.js desde cero" },
    "inscritos": 48, "completaron": 12, "progresoPromedio": 62, "notaPromedio": 78,
    "lecciones": [
      { "id": 1, "titulo": "Introducción", "tipo": "contenido", "orden": 1, "llegaron": 48, "detenidos": 7 },
      { "id": 3, "titulo": "Express básico", "tipo": "contenido", "orden": 3, "llegaron": 33, "detenidos": 14 },
      { "id": 4, "titulo": "Cuestionario 1", "tipo": "cuestionario", "orden": 4, "llegaron": 19, "detenidos": 7 }
    ],
    "mayorCaida": { "leccionId": 3, "titulo": "Express básico", "detenidos": 14 }
  }
}
```
Cómo se calcula cada dato:
- **`llegaron`**: inscritos que tienen la lección desbloqueada, es decir, con todas las anteriores completadas.
- **`detenidos`**: inscritos cuya **primera lección sin completar** es esta.
- **`mayorCaida`**: la lección con más detenidos (RF-16). Si hay empate, gana la de menor orden. Es `null` si no hay nadie detenido.
- **`progresoPromedio`**: promedio del porcentaje de avance de los inscritos, como entero. Es 0 si no hay inscritos.
- **`notaPromedio`**: promedio de `mejorNota` de todos los cuestionarios rendidos en el curso, como entero. Es `null` si nadie rindió.
- **`completaron`**: inscripciones con `completado = true`.

**Errores:** 403 `NO_ES_DUENO` · 404

---

### 3.5 Inscripción y progreso — B

#### 19. `POST /cursos/:id/inscripcion` · Estudiante
Sin body.

**201**
```json
{ "data": { "id": 7, "cursoId": 1, "estudianteId": 3, "fechaInscripcion": "...", "completado": false } }
```
**Errores:** 403 `ROL_NO_PERMITIDO` · 404 `CURSO_NO_ENCONTRADO` (no existe o no está publicado) · 409 `YA_INSCRITO` (RN-04)

#### 20. `GET /inscripciones/mias` · Estudiante
Solo devuelve las inscripciones propias (RN-08). El ID del estudiante sale **del token**, nunca de la URL.

**200**
```json
{
  "data": [
    {
      "inscripcionId": 7, "fechaInscripcion": "...", "completado": false,
      "curso": { "id": 1, "titulo": "Node.js desde cero", "categoria": "programacion", "portadaUrl": null, "estado": "publicado", "instructor": { "id": 1, "nombre": "Ana Pérez" } },
      "completadas": 3, "total": 5, "porcentaje": 60, "leccionActualId": 4
    }
  ]
}
```
`leccionActualId` es la primera lección sin completar, y sirve para el botón "Continuar". Es `null` si el curso está terminado.

#### 21. `GET /cursos/:id/progreso` · Inscrito
Alimenta el temario lateral de la vista de lección.

**200**
```json
{
  "data": {
    "cursoId": 1, "titulo": "Node.js desde cero", "completadas": 2, "total": 5, "porcentaje": 40, "completado": false, "leccionActualId": 3,
    "lecciones": [
      { "id": 1, "titulo": "Introducción", "tipo": "contenido", "orden": 1, "estado": "completada" },
      { "id": 2, "titulo": "Instalar Node", "tipo": "contenido", "orden": 2, "estado": "completada" },
      { "id": 3, "titulo": "Express básico", "tipo": "contenido", "orden": 3, "estado": "disponible" },
      { "id": 4, "titulo": "Cuestionario 1", "tipo": "cuestionario", "orden": 4, "estado": "bloqueada", "intentos": 0, "mejorNota": null },
      { "id": 5, "titulo": "APIs REST", "tipo": "contenido", "orden": 5, "estado": "bloqueada" }
    ]
  }
}
```
Valores de `estado`:
- `completada`
- `disponible`
- `bloqueada`
- `reprobada`: un cuestionario con los 3 intentos usados sin aprobar. El estudiante queda bloqueado en ese punto del curso.

**Errores:** 403 `NO_INSCRITO` · 404 `CURSO_NO_ENCONTRADO`

#### 22. `GET /lecciones/:id` · Inscrito
**200** para una lección de contenido:
```json
{ "data": { "id": 3, "cursoId": 1, "titulo": "Express básico", "tipo": "contenido", "orden": 3, "contenido": "Texto...", "videoUrl": "https://...", "completada": false } }
```
**200** para un cuestionario (**nunca incluye `indiceCorrecto`**, RN-02):
```json
{
  "data": {
    "id": 4, "cursoId": 1, "titulo": "Cuestionario 1", "tipo": "cuestionario", "orden": 4, "notaMinima": 70,
    "preguntas": [ { "id": 10, "enunciado": "¿Qué método HTTP crea un recurso?", "opciones": ["GET", "POST", "PUT"] } ],
    "intentos": 1, "intentosRestantes": 2, "mejorNota": 60, "aprobada": false
  }
}
```
**Errores:** 403 `ROL_NO_PERMITIDO` · 403 `NO_INSCRITO` · 403 `LECCION_BLOQUEADA` (RN-01) · 404 `LECCION_NO_ENCONTRADA`

#### 23. `POST /lecciones/:id/completar` · Inscrito
Sin body. Es **idempotente**: completar una lección que ya estaba completada responde 200 igual.

**200**
```json
{ "data": { "leccionId": 3, "completada": true, "progresoCurso": { "completadas": 3, "total": 5, "porcentaje": 60, "cursoCompletado": false } } }
```
**Errores:** 403 `NO_INSCRITO` · 403 `LECCION_BLOQUEADA` · 404 · 422 `LECCION_ES_CUESTIONARIO` (un cuestionario se completa aprobándolo, no con este endpoint)

---

### 3.6 Cuestionarios — B

#### 24. `POST /lecciones/:id/intentos` · Inscrito
```json
{ "respuestas": [ { "preguntaId": 10, "indice": 1 }, { "preguntaId": 11, "indice": 1 } ] }
```
- **Forma (responde 400 si falla):** un arreglo de objetos `{ preguntaId, indice }` con enteros.
- **Contenido (responde 422 `RESPUESTAS_INVALIDAS` si falla):** exactamente una respuesta por cada pregunta de la lección, sin repetir, y con cada `indice` dentro del rango de opciones.

**201** (cada intento es un recurso nuevo):
```json
{
  "data": {
    "nota": 80, "aprobado": true, "correctas": 4, "totalPreguntas": 5, "notaMinima": 70,
    "intento": 2, "intentosRestantes": 1, "mejorNota": 80, "leccionAprobada": true,
    "progresoCurso": { "completadas": 4, "total": 5, "porcentaje": 80, "cursoCompletado": false }
  }
}
```
- La nota se calcula como `round(correctas / totalPreguntas × 100)`. Se guarda la **mejor** nota (RN-03).
- `aprobado` se refiere a **este** intento; `leccionAprobada` dice si `mejorNota >= notaMinima`.
- Al aprobar, el progreso de la lección se marca `completada = true` y se desbloquea la siguiente.
- **No se dice qué preguntas estaban bien o mal**, solo cuántas (RN-02).
- Si ya aprobó, puede seguir rindiendo mientras le queden intentos; se conserva la mejor nota.

**Errores:** 403 `NO_INSCRITO` · 403 `LECCION_BLOQUEADA` · 403 `SIN_INTENTOS` (ya usó los 3) · 404 · 422 `LECCION_NO_ES_CUESTIONARIO` · 422 `RESPUESTAS_INVALIDAS`

#### 25. `GET /instructor/lecciones/:id/preguntas` · Dueño · *Extra*
El editor necesita mostrar cuál es la opción correcta para poder editarla. `indiceCorrecto` **solo** lo recibe el instructor dueño, y **nunca** aparece en ninguna ruta de estudiante.

**200**
```json
{ "data": [ { "id": 10, "enunciado": "¿Qué método HTTP crea un recurso?", "opciones": ["GET", "POST", "PUT"], "indiceCorrecto": 1 } ] }
```
**Errores:** 403 · 404 · 422 `LECCION_NO_ES_CUESTIONARIO`

#### 26. `POST /lecciones/:id/preguntas` · Dueño
```json
{ "enunciado": "¿Qué código indica un recurso creado?", "opciones": ["200 OK", "201 Created", "404 Not Found"], "indiceCorrecto": 1 }
```
- `enunciado`: 5 a 500 caracteres.
- `opciones`: de 2 a 6 textos de 1 a 200 caracteres, sin repetir.
- `indiceCorrecto`: un entero entre 0 y la cantidad de opciones menos 1.

**201**: `{ "data": Pregunta }`, con `indiceCorrecto`, porque quien la recibe es el dueño.

**Errores:** 400 · 403 · 404 · 422 `LECCION_NO_ES_CUESTIONARIO`

#### 27. `PUT /preguntas/:id` · Dueño
El mismo body que al crear.

**200**: `{ "data": Pregunta }`

**Errores:** 400 · 403 · 404 `PREGUNTA_NO_ENCONTRADA`

#### 28. `DELETE /preguntas/:id` · Dueño
**204**

**Errores:** 403 · 404 · 422 `CUESTIONARIO_SIN_PREGUNTAS` (si el curso está publicado y es la última pregunta del cuestionario)

---

## 4. Catálogo de códigos de error

Ejemplo de error de validación:
```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Datos inválidos", "details": [ { "campo": "email", "mensaje": "Email inválido" } ] } }
```
En los demás errores `details` es `null`, salvo donde se indica lo contrario.

| `code` | HTTP | Cuándo |
|---|---|---|
| `VALIDATION_ERROR` | 400 | Falla el esquema de Zod (body, params o query) |
| `TOKEN_REQUERIDO` | 401 | Ruta protegida sin header `Authorization` |
| `TOKEN_INVALIDO` | 401 | Token mal formado, con firma incorrecta o expirado |
| `CREDENCIALES_INVALIDAS` | 401 | Email o contraseña incorrectos en el login |
| `ROL_NO_PERMITIDO` | 403 | El rol del usuario no puede usar esa ruta |
| `NO_ES_DUENO` | 403 | El instructor no es dueño del curso (RN-07) |
| `NO_INSCRITO` | 403 | El estudiante no está inscrito en el curso |
| `LECCION_BLOQUEADA` | 403 | La lección anterior no está completada o aprobada (RN-01). `details` trae `{ "cursoId": 1 }` para que el frontend muestre el temario |
| `SIN_INTENTOS` | 403 | Ya usó los 3 intentos del cuestionario (RN-03) |
| `CURSO_NO_ENCONTRADO` | 404 | No existe o no es visible para ese usuario |
| `LECCION_NO_ENCONTRADA` | 404 | |
| `PREGUNTA_NO_ENCONTRADA` | 404 | |
| `RUTA_NO_ENCONTRADA` | 404 | La ruta no existe |
| `EMAIL_EN_USO` | 409 | Registro o cambio de email con un email ya usado |
| `YA_INSCRITO` | 409 | Inscripción duplicada (RN-04) |
| `CURSO_CON_INSCRITOS` | 409 | Intento de eliminar un curso con inscritos (RN-06) |
| `CONFLICTO` | 409 | Respaldo del `errorHandler`: un índice UNIQUE de la base rechazó el dato y el servicio no lo tradujo a un código más específico |
| `TRANSICION_INVALIDA` | 422 | Cambio de estado del curso no permitido |
| `CURSO_SIN_LECCIONES` | 422 | Publicar sin lecciones, o dejar sin lecciones un curso publicado (RN-05) |
| `CUESTIONARIO_SIN_PREGUNTAS` | 422 | Publicar con un cuestionario vacío, o dejar vacío el cuestionario de un curso publicado |
| `ORDEN_INVALIDO` | 422 | La lista de IDs para reordenar no coincide con las lecciones del curso |
| `LECCION_ES_CUESTIONARIO` | 422 | Se intentó "completar" un cuestionario |
| `LECCION_NO_ES_CUESTIONARIO` | 422 | Se intentó usar preguntas o intentos en una lección de contenido |
| `RESPUESTAS_INVALIDAS` | 422 | Faltan respuestas, hay repetidas o un índice está fuera de rango |
| `PASSWORD_ACTUAL_INCORRECTA` | 422 | Cambio de contraseña con la contraseña actual incorrecta |
| `DEMASIADOS_INTENTOS` | 429 | Rate limit del login |
| `ERROR_INTERNO` | 500 | Error inesperado; nunca se envía el stack trace al cliente |

---

## 5. Notas de implementación

**Backend**
- **Orden de los middlewares en cada ruta:** `authenticate` → `authorize(rol)` → `validate(esquema)` → `isOwner` / `isEnrolled` → controller.
- **El bloqueo de lecciones (RN-01)** se resuelve en `progreso.service.js`, con la función `estaDesbloqueada(inscripcionId, leccion)`: una lección está desbloqueada si **todas** las lecciones con menor `orden` están completadas.
- **`passwordHash` e `indiceCorrecto`** quedan excluidos con el `defaultScope` de Sequelize. Solo se incluyen de forma explícita en el login y al calificar.
- **`categoria`** se valida contra la misma constante que devuelve `GET /categorias`.

**Frontend**
- **Interceptor de axios:** ante un 401 cierra la sesión y redirige al login, **excepto** en `/auth/login` y `/auth/register`, donde el 401 solo significa credenciales incorrectas.
- **Errores de validación:** cuando llega un `VALIDATION_ERROR`, se recorre `details` y cada mensaje se muestra junto a su campo del formulario (RT-F05).
- **Lección bloqueada:** ante un 403 `LECCION_BLOQUEADA`, se muestra un aviso y el temario del curso, que se busca con el `cursoId` que llega en `details`.
- **Desempaquetado de respuestas:** los servicios de `src/api/` devuelven `response.data.data`, así los componentes reciben directamente el objeto.

---

## 6. Decisiones para confirmar en la revisión

1. **Los 3 endpoints extra:** `GET /categorias`, `GET /instructor/cursos/:id` y `GET /instructor/lecciones/:id/preguntas`. Se justifican en el README.
2. **`indiceCorrecto` se envía solo al instructor dueño,** para el editor. Al estudiante nunca le llega.
3. **Curso archivado:** sale del catálogo y no acepta inscripciones nuevas, pero los ya inscritos siguen accediendo.
4. **Publicar exige** al menos 1 lección y que cada cuestionario tenga al menos 1 pregunta.
5. **Después de aprobar** un cuestionario se puede seguir rindiendo mientras queden intentos, y se conserva la mejor nota.
6. **El registro devuelve token,** así el usuario queda logueado al registrarse.
7. **Rate limit del login:** 5 intentos cada 15 minutos por IP.
8. **Cambios en un cuestionario ya rendido:** si el instructor cambia las preguntas o la `notaMinima` después de que hubo intentos, se conserva lo que ya estaba aprobado y la mejor nota guardada. No se recalcula, para que ningún estudiante pierda una lección que ya aprobó. Los intentos nuevos se califican con las preguntas y la nota mínima actuales.
