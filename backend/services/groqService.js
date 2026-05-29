import Groq from 'groq-sdk';

export const generateQuizQuestions = async (topic, difficulty) => {

  console.log('API KEY:', process.env.GROQ_API_KEY); // ← add this line

  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

  const prompt = `
You are a quiz generator. Generate exactly 10 multiple choice questions about "${topic}" at "${difficulty}" difficulty level.

Rules:
- Each question must have exactly 4 options
- Only one option is correct
- Include a brief explanation for the correct answer
- Difficulty: easy = basic concepts, medium = applied knowledge, hard = advanced/tricky

Respond with ONLY a valid JSON array, no extra text, no markdown, no backticks.

Format:
[
  {
    "question": "Your question here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": "Option A",
    "explanation": "Brief explanation why this is correct."
  }
]
`;

  const response = await groq.chat.completions.create({
    model       : 'llama-3.3-70b-versatile',
    messages    : [{ role: 'user', content: prompt }],
    temperature : 0.7,
    max_tokens  : 3000,
  });

  const content   = response.choices[0]?.message?.content?.trim();
  const cleaned   = content.replace(/```json|```/g, '').trim();
  const questions = JSON.parse(cleaned);

  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error('Invalid questions format from AI');
  }

  return questions;
};
