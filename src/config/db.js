const mongoose = require('mongoose');
const { MONGODB_URI } = require('./env');

let isConnected = false;

async function connectDB(uri = MONGODB_URI) {
  if (isConnected) return mongoose.connection;

  mongoose.set('strictQuery', true);
  await mongoose.connect(uri);
  isConnected = true;
  return mongoose.connection;
}

async function disconnectDB() {
  if (!isConnected) return;
  await mongoose.disconnect();
  isConnected = false;
}

module.exports = { connectDB, disconnectDB };
