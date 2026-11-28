import app from './app.js';
import { env } from './config/env.js';
import { sequelize } from './config/database.js';

async function iniciar() {
  try {
    await sequelize.authenticate();
    app.listen(env.PORT, () => {
      console.log(`API de MiniAula escuchando en el puerto ${env.PORT}`);
    });
  } catch (error) {
    console.error('No se pudo conectar a la base de datos:', error.message);
    process.exit(1);
  }
}

iniciar();
