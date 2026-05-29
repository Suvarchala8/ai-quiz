import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../hooks/useQuiz';
import { TOPICS, DIFFICULTIES, ROUTES } from '../utils/constants';
import LoadingSpinner from '../components/LoadingSpinner';
import { generateQuiz } from '../services/quizService';

const HomePage = () => {
  const { state, setTopic, setDifficulty, dispatch } = useQuiz();
  const navigate                = useNavigate();
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [search, setSearch]     = useState('');

  const filtered = TOPICS.filter((t) =>
    t.label.toLowerCase().includes(search.toLowerCase())
  );

  const handleStart = async () => {
    if (!state.topic || !state.difficulty) {
      setError('Please select a topic and difficulty level.');
      return;
    }
    setError('');
    setLoading(true);
    dispatch({ type: 'QUIZ_LOADING' });
    try {
      const { data } = await generateQuiz(state.topic, state.difficulty);
      dispatch({ type: 'QUIZ_READY', payload: { questions: data.questions } });
      navigate(ROUTES.QUIZ);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to generate quiz. Please try again.';
      dispatch({ type: 'QUIZ_ERROR', payload: msg });
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">

      {/* Hero */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold px-4 py-1.5 rounded-full">
          ✨ Powered by AI — Groq + Llama 3
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white leading-tight">
          Test Your Knowledge<br />
          <span className="text-purple-400">Instantly</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          Pick any subject, choose your difficulty, and get an AI-generated quiz in seconds.
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-sm mx-auto">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
        <input
          type="text"
          placeholder="Search topics..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-gray-900 border border-gray-700 text-white placeholder-gray-600 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 transition-colors"
        />
      </div>

      {/* Topic Grid */}
      <section className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500">
          Choose a Topic — {filtered.length} available
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {filtered.map((t) => (
            <button
              key={t.id}
              onClick={() => setTopic(t.id)}
              className={`flex flex-col items-start gap-2 p-4 rounded-xl border text-left transition-all hover:scale-[1.02] active:scale-[0.98] ${
                state.topic === t.id
                  ? 'border-purple-500 bg-purple-500/10 shadow-lg shadow-purple-500/10'
                  : 'border-gray-800 bg-gray-900 hover:border-gray-600'
              }`}
            >
              <span className="text-2xl">{t.icon}</span>
              <div>
                <p className={`text-sm font-semibold ${state.topic === t.id ? 'text-white' : 'text-gray-300'}`}>
                  {t.label}
                </p>
                <p className="text-xs text-gray-500 mt-0.5 leading-snug">{t.desc}</p>
              </div>
              {state.topic === t.id && (
                <span className="text-xs text-purple-400 font-medium">✓ Selected</span>
              )}
            </button>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-gray-500 py-8">No topics match "{search}"</p>
        )}
      </section>

      {/* Difficulty */}
      <section className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500">
          Choose Difficulty
        </h2>
        <div className="flex gap-3 max-w-md">
          {DIFFICULTIES.map((d) => (
            <button
              key={d.id}
              onClick={() => setDifficulty(d.id)}
              className={`flex-1 py-3 rounded-xl border text-sm font-semibold transition-all capitalize ${
                state.difficulty === d.id
                  ? `border-purple-500 bg-purple-500/10 ${d.color}`
                  : 'border-gray-800 bg-gray-900 text-gray-400 hover:border-gray-600 hover:text-white'
              }`}
            >
              {d.id === 'easy'   && '😊 '}
              {d.id === 'medium' && '🤔 '}
              {d.id === 'hard'   && '🔥 '}
              {d.label}
            </button>
          ))}
        </div>
      </section>

      {/* Selected summary */}
      {(state.topic || state.difficulty) && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl px-5 py-3 flex items-center gap-3 text-sm max-w-md">
          <span className="text-gray-400">Selected:</span>
          {state.topic && (
            <span className="bg-purple-500/20 text-purple-300 px-2.5 py-1 rounded-lg capitalize">
              {TOPICS.find(t => t.id === state.topic)?.label}
            </span>
          )}
          {state.difficulty && (
            <span className="bg-gray-800 text-gray-300 px-2.5 py-1 rounded-lg capitalize">
              {state.difficulty}
            </span>
          )}
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="text-sm text-red-400 bg-red-500/10 border border-red-800/50 rounded-xl px-4 py-3 max-w-md">
          ⚠️ {error}
        </p>
      )}

      {/* Start Button */}
      <button
        onClick={handleStart}
        disabled={loading || !state.topic || !state.difficulty}
        className="flex items-center justify-center gap-2 w-full max-w-md py-4 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all text-lg shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:scale-[1.01] active:scale-[0.99]"
      >
        {loading
          ? <LoadingSpinner size="sm" text="Generating quiz..." />
          : <> 🚀 Start Quiz — 10 Questions </>
        }
      </button>

      {/* Stats footer */}
      <div className="flex items-center justify-center gap-8 text-center pt-4 border-t border-gray-800">
        <Stat value="15+"  label="Subjects"      />
        <Stat value="AI"   label="Generated"     />
        <Stat value="30s"  label="Per Question"  />
        <Stat value="Free" label="No Login"      />
      </div>
    </div>
  );
};

const Stat = ({ value, label }) => (
  <div>
    <p className="text-xl font-black text-purple-400">{value}</p>
    <p className="text-xs text-gray-500 mt-0.5">{label}</p>
  </div>
);

export default HomePage;