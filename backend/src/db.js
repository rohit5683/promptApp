const mongoose = require('mongoose');

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  throw new Error('DATABASE_URL is not set');
}

async function connectDB() {
  await mongoose.connect(DATABASE_URL, {
    serverSelectionTimeoutMS: 5000,
  });
}

module.exports = { connectDB, mongoose };
