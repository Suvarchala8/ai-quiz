export const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

export const calcPercentage = (score, total) =>
  total === 0 ? 0 : Math.round((score / total) * 100);

export const getGrade = (pct) => {
  if (pct >= 90) return { label: 'A+', color: 'text-emerald-400' };
  if (pct >= 80) return { label: 'A',  color: 'text-green-400'   };
  if (pct >= 70) return { label: 'B',  color: 'text-blue-400'    };
  if (pct >= 60) return { label: 'C',  color: 'text-yellow-400'  };
  return               { label: 'F',  color: 'text-red-400'      };
};

export const getResultMessage = (pct) => {
  if (pct >= 90) return 'Outstanding! You nailed it!';
  if (pct >= 70) return 'Great job! Keep it up!';
  if (pct >= 60) return 'Good effort! You passed!';
  return 'Keep practising — you\'ll get there!';
};

export const saveToStorage = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
};

export const getFromStorage = (key) => {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
};

export const removeFromStorage = (key) => {
  try { localStorage.removeItem(key); } catch {}
};