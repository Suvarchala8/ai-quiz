import { createContext, useContext, useReducer, useCallback } from 'react';
import { QUIZ_CONFIG } from '../utils/constants';

const QuizContext = createContext(null);

const initialState = {
  questions    : [],
  currentIndex : 0,
  answers      : {},      // { questionIndex: selectedOption }
  score        : 0,
  topic        : '',
  difficulty   : '',
  timeLeft     : QUIZ_CONFIG.TIME_PER_QUESTION,
  status       : 'idle', // idle | loading | active | finished
  error        : null,
  attemptId    : null,
};

const quizReducer = (state, { type, payload }) => {
  switch (type) {
    case 'SET_TOPIC':
      return { ...state, topic: payload };

    case 'SET_DIFFICULTY':
      return { ...state, difficulty: payload };

    case 'QUIZ_LOADING':
      return { ...state, status: 'loading', error: null };

    case 'QUIZ_READY':
      return {
        ...state,
        questions    : payload.questions,
        status       : 'active',
        currentIndex : 0,
        answers      : {},
        score        : 0,
        timeLeft     : QUIZ_CONFIG.TIME_PER_QUESTION,
        error        : null,
      };

    case 'QUIZ_ERROR':
      return { ...state, status: 'idle', error: payload };

    case 'ANSWER':
      return {
        ...state,
        answers: { ...state.answers, [payload.index]: payload.answer },
      };

    case 'NEXT':
      return {
        ...state,
        currentIndex : Math.min(state.currentIndex + 1, state.questions.length - 1),
        timeLeft     : QUIZ_CONFIG.TIME_PER_QUESTION,
      };

    case 'PREV':
      return {
        ...state,
        currentIndex : Math.max(state.currentIndex - 1, 0),
        timeLeft     : QUIZ_CONFIG.TIME_PER_QUESTION,
      };

    case 'TICK':
      return { ...state, timeLeft: Math.max(0, state.timeLeft - 1) };

    case 'FINISH':
      return {
        ...state,
        status    : 'finished',
        score     : payload.score,
        attemptId : payload.attemptId,
      };

    case 'GOTO':
      return {
        ...state,
        currentIndex : payload,
        timeLeft     : QUIZ_CONFIG.TIME_PER_QUESTION,
      };

    case 'RESET':
      return initialState;

    default:
      return state;
  }
};

export const QuizProvider = ({ children }) => {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  const setTopic      = useCallback((t)   => dispatch({ type: 'SET_TOPIC',      payload: t }),           []);
  const setDifficulty = useCallback((d)   => dispatch({ type: 'SET_DIFFICULTY', payload: d }),           []);
  const answerQ       = useCallback((i, a)=> dispatch({ type: 'ANSWER',         payload: { index: i, answer: a } }), []);
  const nextQ         = useCallback(()    => dispatch({ type: 'NEXT'  }),                                []);
  const prevQ         = useCallback(()    => dispatch({ type: 'PREV'  }),                                []);
  const tick          = useCallback(()    => dispatch({ type: 'TICK'  }),                                []);
  const reset         = useCallback(()    => dispatch({ type: 'RESET' }),                                []);

  return (
    <QuizContext.Provider value={{ state, dispatch, setTopic, setDifficulty, answerQ, nextQ, prevQ, tick, reset }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuizContext = () => {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error('useQuizContext must be used inside QuizProvider');
  return ctx;
};

export default QuizContext;