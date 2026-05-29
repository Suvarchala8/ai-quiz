import api from './api';

export const generateQuiz = (topic, difficulty) =>
  api.post('/quiz/generate', { topic, difficulty });
// Returns: { questions: [{question, options, correctAnswer, explanation}] }

export const submitQuiz = (attemptData) =>
  api.post('/quiz/submit', attemptData);
// attemptData: { topic, difficulty, questions, answers, timeTaken, score }

export const getHistory = () =>
  api.get('/quiz/history');

export const getAttempt = (id) =>
  api.get(`/quiz/attempt/${id}`);

export const getLeaderboard = (topic) =>
  api.get('/quiz/leaderboard', { params: { topic } });

export const getTopics = () =>
  api.get('/quiz/topics');