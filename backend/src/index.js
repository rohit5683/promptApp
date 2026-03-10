const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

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

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'PromptVault API is running' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`PromptVault API running on http://localhost:${PORT}`);
});
