export const TOPICS = [
  { id: 'mathematics',  label: 'Mathematics',  icon: '➕', desc: 'Algebra, Calculus, Statistics'  },
  { id: 'science',      label: 'Science',      icon: '🔬', desc: 'Physics, Chemistry, Biology'    },
  { id: 'physics',      label: 'Physics',      icon: '⚛️',  desc: 'Mechanics, Optics, Waves'       },
  { id: 'chemistry',    label: 'Chemistry',    icon: '🧪', desc: 'Organic, Inorganic, Physical'   },
  { id: 'biology',      label: 'Biology',      icon: '🧬', desc: 'Cells, Genetics, Ecology'       },
  { id: 'medicine',     label: 'Medicine',     icon: '🩺', desc: 'Anatomy, Physiology, Clinical'  },
  { id: 'mbbs',         label: 'MBBS',         icon: '🏥', desc: 'MBBS entrance preparation'      },
  { id: 'cse',          label: 'CSE',          icon: '💻', desc: 'DSA, OS, Networks, DBMS'        },
  { id: 'java',         label: 'Java',         icon: '☕', desc: 'Core Java, OOP, Frameworks'     },
  { id: 'python',       label: 'Python',       icon: '🐍', desc: 'Syntax, Libraries, ML basics'   },
  { id: 'webdev',       label: 'Web Dev',      icon: '🌐', desc: 'HTML, CSS, JS, React'           },
  { id: 'aptitude',     label: 'Aptitude',     icon: '🧠', desc: 'Logical, Verbal, Quantitative'  },
  { id: 'history',      label: 'History',      icon: '📜', desc: 'World & Indian History'         },
  { id: 'geography',    label: 'Geography',    icon: '🌍', desc: 'Maps, Climate, Countries'       },
  { id: 'english',      label: 'English',      icon: '📖', desc: 'Grammar, Vocabulary, Writing'   },
];

export const DIFFICULTIES = [
  { id: 'easy',   label: 'Easy',   color: 'text-green-400'  },
  { id: 'medium', label: 'Medium', color: 'text-yellow-400' },
  { id: 'hard',   label: 'Hard',   color: 'text-red-400'    },
];

export const QUIZ_CONFIG = {
  QUESTIONS_PER_QUIZ : 10,
  TIME_PER_QUESTION  : 30,
  PASS_PERCENTAGE    : 60,
};

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const ROUTES = {
  HOME    : '/',
  QUIZ    : '/quiz',
  RESULTS : '/results',
};