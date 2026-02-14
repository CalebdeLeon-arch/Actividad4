const dotenv = require('dotenv');

dotenv.config();

module.exports = {
  PORT: process.env.PORT || 3000,
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/productos_db',
  JWT_SECRET: process.env.JWT_SECRET || 'cambia_esto_en_produccion',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1h',
};
