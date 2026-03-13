const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const { connectDB, mongoose } = require('./db');
const promptRoutes = require('./routes/prompts');
const categoryRoutes = require('./routes/categories');
const tagRoutes = require('./routes/tags');
const collectionRoutes = require('./routes/collections');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/prompts', promptRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/tags', tagRoutes);
app.use('/api/collections', collectionRoutes);

async function checkDatabaseHealth(timeoutMs = 3000) {
  const timeout = new Promise((_, reject) => {
    setTimeout(() => reject(new Error(`Database ping timed out after ${timeoutMs}ms`)), timeoutMs);
  });

  if (mongoose.connection.readyState !== 1 || !mongoose.connection.db) {
    throw new Error('Database is not connected');
  }

  await Promise.race([
    mongoose.connection.db.command({ ping: 1 }),
    timeout,
  ]);
}

// Health check
app.get('/api/health', async (req, res) => {
  try {
    await checkDatabaseHealth();
    res.json({
      status: 'ok',
      message: 'PromptVault API is running',
      database: 'connected',
    });
  } catch (error) {
    res.status(503).json({
      status: 'degraded',
      message: 'PromptVault API is running but database is unavailable',
      database: 'disconnected',
      error: error.message,
    });
  }
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
});

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`PromptVault API running on http://localhost:${PORT}`);
      checkDatabaseHealth()
        .then(() => {
          console.log('Database connection OK');
        })
        .catch((error) => {
          console.error(`Database connection failed: ${error.message}`);
        });
    });
  })
  .catch((error) => {
    console.error(`Failed to connect to database: ${error.message}`);
    process.exit(1);
  });
