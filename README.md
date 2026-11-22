# MiniAula

Plataforma web de cursos cortos (mini LMS) del proyecto final de Ingeniería Web 2. Tiene dos roles:

- **Instructor:** crea cursos con lecciones de contenido y cuestionarios, los publica y ve el avance de sus estudiantes.
- **Estudiante:** explora el catálogo, se inscribe, avanza lección por lección y rinde cuestionarios.

Una lección solo se desbloquea cuando la anterior está completada, y los cuestionarios se califican en el servidor sin enviar nunca las respuestas correctas.

## Stack

| Capa | Tecnología |
|---|---|
| API | Node.js 24, Express 5, Sequelize 6, MySQL 8.4, Zod, JWT, bcryptjs |
| Frontend | React 19, Vite, React Router, Tailwind CSS 4, axios, React Hook Form |
| Infraestructura | Docker Compose: `db` (MySQL con volumen), `api` y `web` (Nginx) |

## Levantar el proyecto

Solo hace falta Docker.

1. Clonar el repositorio y entrar a la carpeta.
2. Crear el archivo de variables a partir del ejemplo:
   ```bash
   cp .env.example .env
   ```
3. Cambiar en `.env` las contraseñas de la base y `JWT_SECRET`. Para generar un secreto:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
4. Levantar todo:
   ```bash
   docker compose up --build
   ```

Al arrancar, la API espera a que MySQL esté listo, corre las migraciones, carga el seed y recién después empieza a escuchar.

| Servicio | URL |
|---|---|
| Frontend | http://localhost:8080 |
| API | http://localhost:3000/api |

Para borrar la base y empezar de cero: `docker compose down -v` y de nuevo `docker compose up --build`.

## Seed

El seed corre solo al levantar Docker y una sola vez: la tabla `SequelizeData` registra qué seeders ya corrieron, así no se duplican los datos. Para correrlo a mano con la API en local (dentro de `api/`):

```bash
npm run db:migrate
npm run db:seed
```

`npm run db:reset` borra todas las tablas y vuelve a cargar todo.

### Usuarios de prueba

Todos tienen la contraseña `Secreta123`.

| Email | Rol | Qué tiene en el seed |
|---|---|---|
| ana@miniaula.test | Instructor | "Node.js desde cero" (publicado) y "SQL práctico" (borrador) |
| carlos@miniaula.test | Instructor | "Diseño de interfaces" e "Inglés para programadores" (publicados) |
| lucia@miniaula.test | Estudiante | Inscrita en Node.js, frente al primer cuestionario sin rendir; inscrita en Inglés sin avance |
| mateo@miniaula.test | Estudiante | Node.js al 80 %; Diseño de interfaces completado |
| sofia@miniaula.test | Estudiante | Node.js con 1 lección; reprobó el cuestionario de Diseño (3 intentos usados) |

Los 3 cursos publicados tienen 5 lecciones y al menos un cuestionario cada uno.

## Variables de entorno

Hay un solo `.env`, en la raíz. Lo usan Docker Compose, la API en local y Vite (`envDir: '..'`).

| Variable | Para qué |
|---|---|
| `DB_NAME`, `DB_USER`, `DB_PASSWORD` | Base de datos y usuario de la aplicación |
| `MYSQL_ROOT_PASSWORD` | Contraseña de root del contenedor de MySQL |
| `DB_HOST`, `DB_PORT` | Dónde está MySQL visto desde tu máquina (API en local). Dentro de Docker la API usa `db:3306` |
| `API_PORT` | Puerto de la API en tu máquina |
| `JWT_SECRET` | Clave para firmar los tokens (mínimo 16 caracteres) |
| `JWT_EXPIRES_IN` | Duración del token, por ejemplo `8h` |
| `CORS_ORIGIN` | Orígenes permitidos, separados por coma |
| `WEB_PORT` | Puerto del frontend en tu máquina |
| `VITE_API_URL` | URL de la API vista desde el navegador. Se escribe en el código compilado, por eso va como argumento del build |

## Desarrollo sin Docker

Con MySQL corriendo (por ejemplo, solo el servicio `docker compose up db`):

```bash
cd api && npm install && npm run db:migrate && npm run db:seed && npm run dev
cd web && npm install && npm run dev
```

El frontend queda en http://localhost:5173.

## Documentación de la API

- Contrato completo: [`docs/contrato-api.md`](docs/contrato-api.md).
- Colección de Postman (v2.1): [`docs/postman/coleccion.json`](docs/postman/coleccion.json), con el entorno [`docs/postman/entorno.json`](docs/postman/entorno.json). Primero corre "Iniciar sesión": su script guarda el token en el entorno.

## Estructura

```
api/
  src/
    config/        env.js (valida el .env con Zod) y database.js
    constants/     categorías, roles, niveles, estados y máximo de intentos
    db/            CommonJS para sequelize-cli: config, migrations, seeders
    middlewares/   authenticate, authorize, validate, esDueno, estaInscrito, rateLimiter, errores
    modelos/       los 6 modelos y sus relaciones
    modulos/       un módulo por dominio: rutas, controlador, servicio, repositorio y esquemas
    utils/         AppError, jwt, password, paginación
web/
  src/
    servicios/     http.js (axios con token y cierre de sesión ante 401) y un servicio por recurso
    contexto/      sesión con Context API y localStorage
    hooks/         useAuth y useFetch
    rutas/         todas las rutas, protegidas por sesión y por rol
    paginas/       autenticacion, catalogo, estudiante, instructor
    componentes/   plantilla y componentes de interfaz
    esquemas/      esquemas de Zod de los formularios
docs/              contrato de API y colección de Postman
```

## Ampliaciones sobre el enunciado

- **`portadaUrl` en cursos:** una URL opcional de imagen de portada (no se suben archivos). Si está vacía, el frontend muestra un recuadro gris.
- **`GET /categorias`:** una sola lista de categorías para la validación del backend y para los filtros y selects del frontend.
- **`GET /instructor/cursos/:id`:** el editor de curso necesita el curso con sus lecciones completas, en cualquier estado.
- **`GET /instructor/lecciones/:id/preguntas`:** el editor de preguntas necesita ver `indiceCorrecto`; solo lo recibe el instructor dueño.

## Video

Pendiente.
