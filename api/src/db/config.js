const path = require('node:path');

require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });

const config = {
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  dialect: 'mysql',
  timezone: '+00:00',
  seederStorage: 'sequelize',
  seederStorageTableName: 'SequelizeData',
};

module.exports = {
  development: config,
  test: config,
  production: config,
};
