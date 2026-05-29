import { useEffect, useCallback } from 'react';
import { useNavigate }           from 'react-router-dom';
import { useQuiz }               from '../hooks/useQuiz';
import useTimer                  from '../hooks/useTimer';
import Timer                     from '../components/Timer';
import QuizCard                  from '../components/QuizCard';
import LoadingSpinner            from '../components/LoadingSpinner';
import { submitQuiz }            from '../services/quizService';
import { ROUTES, QUIZ_CONFIG, TOPICS } from '../utils/constants';
import { calcPercentage }        from '../utils/helpers';

const QuizPage = () => {
  const navigate = useNavigate();
  const { state, answerQ, nextQ, prevQ, tick, dispatch } = useQuiz();
  const { questions, currentIndex, answers, topic, difficulty, timeLeft, status } = state;

  useEffect(() => {
    if (status === 'idle')     navigate(ROUTES.HOME,    { replace: true });
    if (status === 'finished') navigate(ROUTES.RESULTS, { replace: true });
  }, [status, navigate]);

  const calcScore = useCallback(() =>
    questions.reduce((acc, q, i) => acc + (answers[i] === q.correctAnswer ? 1 : 0), 0),
  [questions, answers]);

  const handleFinish = useCallback(async () => {
    const score = calcScore();
    try {
      const timeTaken = (questions.length * QUIZ_CONFIG.TIME_PER_QUESTION) - timeLeft;
      const { data }  = await submitQuiz({ topic, difficulty, questions, answers, timeTaken, score });
      dispatch({ type: 'FINISH', payload: { score, attemptId: data?.attemptId || null } });
    } catch {
      // backend offline — still show results
      dispatch({ type: 'FINISH', payload: { score, attemptId: null } });
    }
  }, [calcScore, topic, difficulty, questions, answers, timeLeft, dispatch]);

  const onExpire = useCallback(() => {
    if (currentIndex < questions.length - 1) nextQ();
    else handleFinish();
  }, [currentIndex, questions.length, nextQ, handleFinish]);

  useTimer(status === 'active', tick, onExpire, timeLeft);

  const isLast   = currentIndex === questions.length - 1;
  const answered = Object.keys(answers).length;
  const topicLabel = TOPICS.find(t => t.id === topic)?.label || topic;

  if (status === 'loading') return <LoadingSpinner fullscreen text="AI is generating your quiz..." />;
  if (!questions.length)    return <LoadingSpinner fullscreen />;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">

      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-white capitalize">
            {topicLabel}
            <span className="text-gray-500 mx-2">·</span>
            <span className="text-gray-400 capitalize">{difficulty}</span>
          </span>
          <span className="text-gray-400">{answered}/{questions.length} answered</span>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-purple-600 transition-all duration-300"
            style={{ width: `${calcPercentage(currentIndex + 1, questions.length)}%` }}
          />
        </div>

        <Timer timeLeft={timeLeft} />
      </div>

      {/* Question */}
      <QuizCard
        question={questions[currentIndex]}
        questionNumber={currentIndex + 1}
        totalQuestions={questions.length}
        selectedAnswer={answers[currentIndex]}
        onAnswer={(ans) => answerQ(currentIndex, ans)}
      />

      {/* Navigation */}
      <div className="flex gap-3">
        <button
          onClick={prevQ}
          disabled={currentIndex === 0}
          className="flex-1 py-3 bg-gray-800 hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed text-white rounded-xl transition-colors text-sm font-medium"
        >
          ← Previous
        </button>
        {isLast ? (
          <button
            onClick={handleFinish}
            className="flex-1 py-3 bg-green-600 hover:bg-green-500 text-white rounded-xl transition-colors text-sm font-semibold"
          >
            Submit Quiz ✓
          </button>
        ) : (
          <button
            onClick={nextQ}
            className="flex-1 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-colors text-sm font-medium"
          >
            Next →
          </button>
        )}
      </div>

      {/* Dot navigator */}
      <div className="flex flex-wrap gap-2 justify-center">
        {questions.map((_, i) => (
          <button
            key={i}
            onClick={() => dispatch({ type: 'GOTO', payload: i })}
            className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all ${
              i === currentIndex ? 'bg-purple-600 text-white'
              : answers[i]      ? 'bg-green-800 text-green-200'
              :                   'bg-gray-800 text-gray-500 hover:bg-gray-700'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizPage;