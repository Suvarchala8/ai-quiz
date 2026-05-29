const OPTION_LABELS = ['A', 'B', 'C', 'D'];

const QuizCard = ({ question, questionNumber, totalQuestions, selectedAnswer, onAnswer, showResult = false }) => {
  if (!question) return null;

  const getOptionStyle = (option) => {
    const isSelected = selectedAnswer === option;
    const isCorrect  = option === question.correctAnswer;

    if (showResult) {
      if (isCorrect)                       return 'border-green-500 bg-green-500/10 text-green-300';
      if (isSelected && !isCorrect)        return 'border-red-500   bg-red-500/10   text-red-300';
      return 'border-gray-700 text-gray-500';
    }

    if (isSelected) return 'border-purple-500 bg-purple-500/10 text-white';
    return 'border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white cursor-pointer';
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-5">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
          Question {questionNumber} of {totalQuestions}
        </span>
        {question.difficulty && (
          <span className={`text-xs px-2 py-0.5 rounded-full border ${
            question.difficulty === 'easy'   ? 'border-green-800  text-green-400'  :
            question.difficulty === 'medium' ? 'border-yellow-800 text-yellow-400' :
                                               'border-red-800    text-red-400'
          }`}>
            {question.difficulty}
          </span>
        )}
      </div>

      {/* Question text */}
      <p className="text-white text-lg leading-relaxed font-medium">
        {question.question}
      </p>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            disabled={showResult || !!selectedAnswer}
            onClick={() => onAnswer?.(option)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all ${getOptionStyle(option)}`}
          >
            <span className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-800 text-xs font-bold flex-shrink-0">
              {OPTION_LABELS[idx]}
            </span>
            <span className="text-sm leading-snug">{option}</span>
          </button>
        ))}
      </div>

      {/* Explanation shown after answer */}
      {showResult && question.explanation && (
        <div className="mt-2 p-4 bg-blue-950/50 border border-blue-800/50 rounded-xl">
          <p className="text-xs text-blue-400 font-semibold mb-1">Explanation</p>
          <p className="text-sm text-blue-200 leading-relaxed">{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

export default QuizCard;