import { calcPercentage, getGrade, getResultMessage } from '../utils/helpers';
import { QUIZ_CONFIG } from '../utils/constants';

const ScoreCard = ({ score, total, topic, difficulty, timeTaken }) => {
  const pct    = calcPercentage(score, total);
  const grade  = getGrade(pct);
  const passed = pct >= QUIZ_CONFIG.PASS_PERCENTAGE;

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center space-y-6">

      {/* Pass / Fail badge */}
      <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold border ${
        passed
          ? 'bg-green-500/10 text-green-400 border-green-800'
          : 'bg-red-500/10   text-red-400   border-red-800'
      }`}>
        {passed ? '✅ Passed' : '❌ Failed'}
      </div>

      {/* Grade ring */}
      <div>
        <div className={`text-7xl font-black ${grade.color}`}>{grade.label}</div>
        <div className="text-5xl font-bold text-white mt-2">{pct}%</div>
        <p className="text-gray-400 mt-2">{getResultMessage(pct)}</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        <Stat label="Score"      value={`${score}/${total}`}       />
        <Stat label="Topic"      value={topic}                      />
        <Stat label="Difficulty" value={difficulty}                 />
        {timeTaken && <Stat label="Time taken" value={formatTime(timeTaken)} />}
      </div>

      {/* Progress bar */}
      <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            pct >= 70 ? 'bg-green-500' : pct >= 50 ? 'bg-yellow-500' : 'bg-red-500'
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

const Stat = ({ label, value }) => (
  <div className="bg-gray-800/60 rounded-xl p-3">
    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{label}</p>
    <p className="text-white font-semibold capitalize text-sm">{value}</p>
  </div>
);

export default ScoreCard;