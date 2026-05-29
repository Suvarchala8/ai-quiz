import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz }     from '../hooks/useQuiz';
import ScoreCard       from '../components/ScoreCard';
import QuizCard        from '../components/QuizCard';
import { ROUTES }      from '../utils/constants';

const ResultsPage = () => {
  const navigate = useNavigate();
  const { state, reset } = useQuiz();
  const { questions, answers, score, topic, difficulty, status } = state;

  useEffect(() => {
    if (status !== 'finished') navigate(ROUTES.HOME, { replace: true });
  }, [status, navigate]);

  const handleRetry = () => { reset(); navigate(ROUTES.HOME); };

  if (status !== 'finished') return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 space-y-8">
      <h1 className="text-2xl font-bold text-center text-white">Quiz Complete! 🎉</h1>

      <ScoreCard
        score={score}
        total={questions.length}
        topic={topic}
        difficulty={difficulty}
      />

      <button
        onClick={handleRetry}
        className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl transition-colors text-lg"
      >
        🚀 Take Another Quiz
      </button>

      {/* Answer review */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-white border-b border-gray-800 pb-2">
          Answer Review
        </h2>
        {questions.map((q, i) => (
          <QuizCard
            key={i}
            question={q}
            questionNumber={i + 1}
            totalQuestions={questions.length}
            selectedAnswer={answers[i]}
            showResult
          />
        ))}
      </section>
    </div>
  );
};

export default ResultsPage;