import { useState } from 'react';
import { ChevronLeft, ChevronRight, Check, X } from 'lucide-react';

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // 0-3, index of correct option
}

export interface QuizData {
  dayNumber: number;
  dayTitle: string;
  questions: QuizQuestion[];
}

interface QuizComponentProps {
  quiz: QuizData;
  onClose: () => void;
  onComplete: (score: number, totalQuestions: number) => Promise<void>;
  isLoading?: boolean;
}

interface QuizResult {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
}

function QuizComponent({ quiz, onClose, onComplete, isLoading = false }: QuizComponentProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Map<number, number>>(new Map());
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
  const [score, setScore] = useState(0);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isAnswered = selectedAnswers.has(currentQuestion.id);
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;
  const isFirstQuestion = currentQuestionIndex === 0;

  const handleSelectAnswer = (optionIndex: number) => {
    setSelectedAnswers(new Map(selectedAnswers).set(currentQuestion.id, optionIndex));
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    // Calculate results
    const results: QuizResult[] = quiz.questions.map((question) => {
      const selectedAnswer = selectedAnswers.get(question.id) ?? -1;
      const isCorrect = selectedAnswer === question.correctAnswer;
      return {
        questionId: question.id,
        selectedAnswer,
        isCorrect,
      };
    });

    const correctCount = results.filter((r) => r.isCorrect).length;
    setScore(correctCount);
    setQuizResults(results);
    setQuizSubmitted(true);

    // Call onComplete to mark day as completed
    setIsSubmitting(true);
    try {
      await onComplete(correctCount, quiz.questions.length);
    } catch (error) {
      console.error('Error marking quiz as complete:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers(new Map());
    setQuizSubmitted(false);
    setQuizResults([]);
    setScore(0);
  };

  // Results view
  if (quizSubmitted) {
    const totalQuestions = quiz.questions.length;
    const percentage = Math.round((score / totalQuestions) * 100);
    const isPassed = percentage >= 70;

    return (
      <div className="w-full max-w-3xl mx-auto">
        <div className="bg-white rounded-lg overflow-hidden shadow-lg">
          {/* Results Header */}
          <div className={`p-6 text-white text-center ${isPassed ? 'bg-gradient-to-r from-green-600 to-green-700' : 'bg-gradient-to-r from-red-600 to-red-700'}`}>
            <h2 className="text-2xl font-bold mb-1">Quiz Complete!</h2>
            <p className="text-base opacity-90 mb-4">{quiz.dayTitle}</p>
            <div className="text-4xl font-bold mb-1">{score}/{totalQuestions}</div>
            <div className="text-lg font-semibold mb-3">{percentage}%</div>
            {isPassed ? (
              <p className="text-lg">Great job! You passed the quiz! 🎉</p>
            ) : (
              <p className="text-lg">Don't worry! Review the material and try again.</p>
            )}
          </div>

          {/* Results Details */}
          <div className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Review Your Answers</h3>
            <div className="space-y-6">
              {quiz.questions.map((question, idx) => {
                const result = quizResults.find((r) => r.questionId === question.id);
                const selectedOptionIndex = result?.selectedAnswer ?? -1;
                const correctOptionIndex = question.correctAnswer;

                return (
                  <div key={question.id} className="border border-gray-300 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-2">
                          Question {idx + 1}: {question.question}
                        </h4>
                      </div>
                      <div className="ml-4 flex-shrink-0">
                        {result?.isCorrect ? (
                          <div className="flex items-center gap-2 text-green-600 font-semibold">
                            <Check size={20} /> Correct
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-red-600 font-semibold">
                            <X size={20} /> Incorrect
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      {question.options.map((option, optionIdx) => {
                        const isSelected = selectedOptionIndex === optionIdx;
                        const isCorrect = optionIdx === correctOptionIndex;

                        let className =
                          'p-3 border rounded-lg transition-colors cursor-not-allowed ';
                        if (isCorrect) {
                          className += 'border-green-500 bg-green-50 text-green-900 font-medium';
                        } else if (isSelected && !isCorrect) {
                          className += 'border-red-500 bg-red-50 text-red-900 font-medium';
                        } else {
                          className += 'border-gray-300 bg-gray-50 text-gray-700';
                        }

                        return (
                          <div key={optionIdx} className={className}>
                            <div className="flex items-center gap-3">
                              {isCorrect && <Check size={18} className="text-green-600" />}
                              {isSelected && !isCorrect && <X size={18} className="text-red-600" />}
                              <span>{option}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex gap-4 justify-center">
              <button
                onClick={resetQuiz}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Retake Quiz
              </button>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Quiz View
  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-white rounded-lg overflow-hidden shadow-lg">
        {/* Quiz Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-1">{quiz.dayTitle}</h2>
            <p className="text-blue-100">Day {quiz.dayNumber} Quiz</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-blue-500 p-2 rounded-lg transition-colors flex-shrink-0"
          >
            <X size={24} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-3 bg-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-gray-700">
              Question {currentQuestionIndex + 1} of {quiz.questions.length}
            </span>
            <span className="text-sm font-semibold text-gray-700">
              {selectedAnswers.size}/{quiz.questions.length} answered
            </span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2 overflow-hidden">
            <div
              className="bg-blue-600 h-full transition-all duration-300"
              style={{
                width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>

        {/* Question Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">{currentQuestion.question}</h3>

          {/* Options */}
          <div className="space-y-2 mb-6">
            {currentQuestion.options.map((option, optionIdx) => (
              <label
                key={optionIdx}
                className="flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all"
              >
                <input
                  type="radio"
                  name={`question-${currentQuestion.id}`}
                  value={optionIdx}
                  checked={selectedAnswers.get(currentQuestion.id) === optionIdx}
                  onChange={() => handleSelectAnswer(optionIdx)}
                  className="w-4 h-4 text-blue-600 cursor-pointer"
                />
                <span className="ml-4 text-gray-800 font-medium">{option}</span>
              </label>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center gap-3">
            <button
              onClick={handlePrevious}
              disabled={isFirstQuestion}
              className="flex items-center gap-2 px-6 py-3 border-2 border-gray-400 text-gray-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
            >
              <ChevronLeft size={20} /> Previous
            </button>

            <div className="text-sm text-gray-600">
              {!isAnswered && <span className="text-orange-600 font-semibold">Please select an answer</span>}
            </div>

            {!isLastQuestion ? (
              <button
                onClick={handleNext}
                disabled={!isAnswered}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next <ChevronRight size={20} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!isAnswered || isSubmitting || isLoading}
                className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Check size={20} /> {isSubmitting || isLoading ? 'Submitting...' : 'Submit Quiz'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizComponent;
