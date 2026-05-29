import dotenv from 'dotenv';
dotenv.config();  // ← must be FIRST before everything

import express from 'express';
import cors    from 'cors';
import quizRoutes   from './routes/quizRoutes.js';
import errorHandler from './middleware/errorHandler.js';

const app  = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/quiz', quizRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: '✅ AI Quiz Backend is running!' });
});

// Error handler — must be last
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});