import { useEffect, useRef, useCallback } from 'react';

/**
 * useTimer
 * @param {boolean}  isRunning - start/stop the interval
 * @param {Function} onTick    - called every second
 * @param {Function} onExpire  - called when timeLeft reaches 0
 * @param {number}   timeLeft  - current remaining seconds (read from QuizContext)
 */
const useTimer = (isRunning, onTick, onExpire, timeLeft) => {
  const intervalRef = useRef(null);

  const clear = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isRunning) { clear(); return; }

    intervalRef.current = setInterval(() => {
      if (timeLeft <= 1) {
        clear();
        onTick();
        onExpire?.();
      } else {
        onTick();
      }
    }, 1000);

    return clear;
  }, [isRunning, timeLeft]); // re-subscribe whenever timeLeft changes

  return { clear };
};

export default useTimer;