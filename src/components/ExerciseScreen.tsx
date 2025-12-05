import { useState } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, Lightbulb } from 'lucide-react';
import type { Level, Course } from '../App';

interface ExerciseScreenProps {
  level: Level;
  course: Course;
  onComplete: (earnedXP: number) => void;
  onBack: () => void;
}

export function ExerciseScreen({ level, course, onComplete, onBack }: ExerciseScreenProps) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentExercise = level.exercises[currentExerciseIndex];
  const isCorrect = selectedAnswer === currentExercise.correctAnswer;

  const handleSelectAnswer = (index: number) => {
    if (!isAnswered) {
      setSelectedAnswer(index);
    }
  };

  const handleSubmit = () => {
    setIsAnswered(true);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentExerciseIndex < level.exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setShowExplanation(false);
    } else {
      // Complete the level
      const earnedXP = 50;
      onComplete(earnedXP);
    }
  };

  const progress = ((currentExerciseIndex + 1) / level.exercises.length) * 100;

  return (
    <div className="min-h-screen bg-[#0f1419] flex flex-col">
      {/* Header */}
      <div className="bg-[#1a1f2e] px-6 py-4 border-b border-white/10">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <p className="text-sm text-slate-400">Level {level.id}</p>
            <p className="text-white">{level.name}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Question {currentExerciseIndex + 1} of {level.exercises.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${course.color} transition-all duration-300`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 px-6 py-8 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl text-white mb-8">{currentExercise.question}</h2>

          {/* Options */}
          <div className="space-y-3 mb-8">
            {currentExercise.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrectAnswer = index === currentExercise.correctAnswer;
              
              let borderColor = 'border-white/10';
              let bgColor = 'bg-white/5';
              
              if (isAnswered) {
                if (isCorrectAnswer) {
                  borderColor = 'border-green-500';
                  bgColor = 'bg-green-500/10';
                } else if (isSelected && !isCorrect) {
                  borderColor = 'border-red-500';
                  bgColor = 'bg-red-500/10';
                }
              } else if (isSelected) {
                borderColor = 'border-indigo-500';
                bgColor = 'bg-indigo-500/10';
              }

              return (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  disabled={isAnswered}
                  className={`w-full p-4 rounded-xl border-2 ${borderColor} ${bgColor} text-left transition-all hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:hover:scale-100`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isAnswered && isCorrectAnswer
                        ? 'bg-green-500'
                        : isAnswered && isSelected && !isCorrect
                        ? 'bg-red-500'
                        : isSelected
                        ? 'bg-indigo-500'
                        : 'bg-white/10'
                    }`}>
                      {isAnswered && isCorrectAnswer ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : isAnswered && isSelected && !isCorrect ? (
                        <XCircle className="w-5 h-5 text-white" />
                      ) : (
                        <span className="text-white">{String.fromCharCode(65 + index)}</span>
                      )}
                    </div>
                    <span className="text-white">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className={`p-5 rounded-xl border-2 ${
              isCorrect
                ? 'bg-green-500/10 border-green-500/50'
                : 'bg-red-500/10 border-red-500/50'
            }`}>
              <div className="flex items-start gap-3">
                <Lightbulb className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                  isCorrect ? 'text-green-400' : 'text-red-400'
                }`} />
                <div>
                  <p className={`mb-2 ${
                    isCorrect ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {isCorrect ? 'Correct!' : 'Not quite right'}
                  </p>
                  <p className="text-sm text-white/80">
                    {currentExercise.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Action */}
      <div className="bg-[#1a1f2e] px-6 py-4 border-t border-white/10">
        <div className="max-w-2xl mx-auto">
          {!isAnswered ? (
            <button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg"
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg"
            >
              {currentExerciseIndex < level.exercises.length - 1 ? 'Next Question' : 'Complete Level'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
