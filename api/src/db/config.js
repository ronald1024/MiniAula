// Configuración que usa sequelize-cli para correr migraciones y seeders.
// Toda la carpeta src/db es CommonJS (ver src/db/package.json) porque sequelize-cli
// no soporta módulos ES: así las migraciones y seeders se escriben con require/module.exports.
const path = require('node:path');

// En local lee el .env de la raíz del monorepo; en Docker las variables llegan desde docker-compose.
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });

const config = {
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  dialect: 'mysql',
  // Guarda en la tabla SequelizeData qué seeders ya corrieron, para que el seed no duplique datos
  // cada vez que se levanta Docker.
  seederStorage: 'sequelize',
  seederStorageTableName: 'SequelizeData',
};

module.exports = {
  development: config,
  test: config,
  production: config,
};
