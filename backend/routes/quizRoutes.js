import express from 'express';
import { generateQuizQuestions } from '../services/groqService.js';

const router = express.Router();

// POST /api/quiz/generate
// Body: { topic, difficulty }
router.post('/generate', async (req, res) => {
  try {
    const { topic, difficulty } = req.body;

    // Validate inputs
    if (!topic || !difficulty) {
      return res.status(400).json({
        message: 'Topic and difficulty are required.',
      });
    }

    const validDifficulties = ['easy', 'medium', 'hard'];
    if (!validDifficulties.includes(difficulty)) {
      return res.status(400).json({
        message: 'Difficulty must be easy, medium, or hard.',
      });
    }

    console.log(`🎯 Generating quiz — Topic: ${topic} | Difficulty: ${difficulty}`);

    const questions = await generateQuizQuestions(topic, difficulty);

    console.log(`✅ Generated ${questions.length} questions`);

    res.status(200).json({ questions });

  } catch (error) {
    console.error('❌ Quiz generation error:', error.message);
    res.status(500).json({
      message: 'Failed to generate quiz. Please try again.',
    });
  }
});

// POST /api/quiz/submit
// Body: { topic, difficulty, score, totalQuestions }
router.post('/submit', async (req, res) => {
  try {
    const { topic, difficulty, score, totalQuestions } = req.body;

    // No database — just send back confirmation with stats
    const percentage = Math.round((score / totalQuestions) * 100);
    const passed     = percentage >= 60;

    res.status(200).json({
      message    : passed ? 'Congratulations! You passed!' : 'Keep practising!',
      score,
      totalQuestions,
      percentage,
      passed,
    });

  } catch (error) {
    console.error('❌ Submit error:', error.message);
    res.status(500).json({ message: 'Submission failed.' });
  }
});

export default router;