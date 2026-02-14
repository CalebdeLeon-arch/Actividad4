const app = require('./app');
const { connectDB } = require('./config/db');
const { PORT } = require('./config/env');

async function start() {
  await connectDB();
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

start().catch((e) => {
  // eslint-disable-next-line no-console
  console.error('Fallo al iniciar el servidor:', e);
  process.exit(1);
});
