import { formatTime } from '../utils/helpers';
import { QUIZ_CONFIG } from '../utils/constants';

const Timer = ({ timeLeft }) => {
  const total   = QUIZ_CONFIG.TIME_PER_QUESTION;
  const pct     = (timeLeft / total) * 100;
  const isLow   = timeLeft <= 10;
  const isCrit  = timeLeft <= 5;

  const barColor = isCrit
    ? 'bg-red-500'
    : isLow
    ? 'bg-yellow-500'
    : 'bg-purple-500';

  const textColor = isCrit
    ? 'text-red-400'
    : isLow
    ? 'text-yellow-400'
    : 'text-white';

  return (
    <div className="flex items-center gap-3">
      {/* Circular countdown */}
      <div className={`text-2xl font-mono font-bold w-16 text-center ${textColor} ${isCrit ? 'animate-pulse' : ''}`}>
        {formatTime(timeLeft)}
      </div>

      {/* Progress bar */}
      <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

export default Timer;