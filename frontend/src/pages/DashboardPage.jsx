import { useState, useEffect } from 'react';
import { useNavigate }         from 'react-router-dom';
import { useAuth }             from '../hooks/useAuth';
import { getHistory }          from '../services/quizService';
import { calcPercentage, getGrade } from '../utils/helpers';
import LoadingSpinner          from '../components/LoadingSpinner';
import { ROUTES }              from '../utils/constants';

const DashboardPage = () => {
  const { user }              = useAuth();
  const navigate              = useNavigate();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getHistory();
        setHistory(data.attempts || []);
      } catch {
        setError('Failed to load quiz history.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  // Aggregate stats
  const totalQuizzes  = history.length;
  const avgScore      = totalQuizzes
    ? Math.round(history.reduce((a, h) => a + calcPercentage(h.score, h.totalQuestions), 0) / totalQuizzes)
    : 0;
  const bestScore     = totalQuizzes
    ? Math.max(...history.map((h) => calcPercentage(h.score, h.totalQuestions)))
    : 0;

  if (loading) return <LoadingSpinner fullscreen text="Loading your stats..." />;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">{user?.name}'s Dashboard</h1>
          <p className="text-gray-400 text-sm mt-0.5">Your quiz history and performance</p>
        </div>
        <button
          onClick={() => navigate(ROUTES.HOME)}
          className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
        >
          New Quiz
        </button>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Total Quizzes" value={totalQuizzes} icon="📝" />
        <StatCard label="Average Score" value={`${avgScore}%`}  icon="📊" />
        <StatCard label="Best Score"    value={`${bestScore}%`} icon="🏆" />
      </div>

      {error && (
        <p className="text-sm text-red-400 bg-red-500/10 border border-red-800 rounded-lg px-4 py-3">
          {error}
        </p>
      )}

      {/* History table */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">Quiz History</h2>

        {history.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-10 text-center">
            <p className="text-4xl mb-3">🎯</p>
            <p className="text-gray-400">No quizzes taken yet.</p>
            <button
              onClick={() => navigate(ROUTES.HOME)}
              className="mt-4 text-sm text-purple-400 hover:text-purple-300 underline"
            >
              Take your first quiz
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {history.map((attempt, i) => {
              const pct   = calcPercentage(attempt.score, attempt.totalQuestions);
              const grade = getGrade(pct);
              return (
                <div
                  key={i}
                  className="bg-gray-900 border border-gray-800 rounded-xl px-5 py-4 flex items-center justify-between hover:border-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className={`text-xl font-black w-10 text-center ${grade.color}`}>
                      {grade.label}
                    </span>
                    <div>
                      <p className="text-white text-sm font-medium capitalize">
                        {attempt.topic}
                        <span className="text-gray-600 mx-1">·</span>
                        <span className="text-gray-400 capitalize">{attempt.difficulty}</span>
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {new Date(attempt.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric', month: 'short', year: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className={`text-lg font-bold ${grade.color}`}>{pct}%</p>
                    <p className="text-xs text-gray-500">
                      {attempt.score}/{attempt.totalQuestions}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

const StatCard = ({ label, value, icon }) => (
  <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 text-center space-y-1">
    <p className="text-2xl">{icon}</p>
    <p className="text-2xl font-bold text-white">{value}</p>
    <p className="text-xs text-gray-500 uppercase tracking-wider">{label}</p>
  </div>
);

export default DashboardPage;