import { ArrowLeft, Lock, Check, Play } from 'lucide-react';
import type { Course, Level } from '../App';

interface CourseDetailProps {
  course: Course;
  onBack: () => void;
  onLevelSelect: (level: Level) => void;
}

export function CourseDetail({ course, onBack, onLevelSelect }: CourseDetailProps) {
  return (
    <div className="min-h-screen bg-[#0f1419]">
      {/* Header */}
      <div className={`bg-gradient-to-br ${course.color} px-6 pt-8 pb-24 relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center mb-6 hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>

          <h1 className="text-3xl text-white mb-2">{course.name}</h1>
          <p className="text-white/80">{course.description}</p>
        </div>
      </div>

      {/* Levels List */}
      <div className="px-6 -mt-16 relative z-10 pb-8">
        <div className="space-y-4">
          {course.levels.map((level, index) => (
            <div key={level.id} className="relative">
              {/* Connector Line */}
              {index < course.levels.length - 1 && (
                <div className="absolute left-7 top-16 w-0.5 h-8 bg-gradient-to-b from-white/20 to-transparent" />
              )}

              <button
                onClick={() => onLevelSelect(level)}
                disabled={level.locked}
                className={`w-full bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 text-left transition-all ${
                  level.locked
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98] cursor-pointer'
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Status Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      level.completed
                        ? `bg-gradient-to-br ${course.color} shadow-lg`
                        : level.locked
                        ? 'bg-white/5 border border-white/10'
                        : `bg-gradient-to-br ${course.color} opacity-50`
                    }`}
                  >
                    {level.completed ? (
                      <Check className="w-7 h-7 text-white" />
                    ) : level.locked ? (
                      <Lock className="w-6 h-6 text-slate-400" />
                    ) : (
                      <Play className="w-6 h-6 text-white" />
                    )}
                  </div>

                  {/* Level Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        level.completed
                          ? 'bg-green-500/20 text-green-400'
                          : level.locked
                          ? 'bg-white/5 text-slate-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}>
                        Level {level.id}
                      </span>
                      {level.score && (
                        <span className="text-xs text-slate-400">
                          Score: {level.score}%
                        </span>
                      )}
                    </div>
                    <h3 className="text-white mb-1">{level.name}</h3>
                    <p className="text-sm text-slate-400">
                      {level.completed
                        ? 'Completed! Review anytime'
                        : level.locked
                        ? 'Complete previous levels to unlock'
                        : `${level.exercises.length} exercises`}
                    </p>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Course Stats */}
        <div className="mt-8 bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h3 className="text-white mb-4">Course Progress</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-slate-400 mb-1">Completed</p>
              <p className="text-2xl text-white">
                {course.levels.filter(l => l.completed).length}/{course.levels.length}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-400 mb-1">Average Score</p>
              <p className="text-2xl text-white">
                {Math.round(
                  course.levels
                    .filter(l => l.score)
                    .reduce((acc, l) => acc + (l.score || 0), 0) /
                    course.levels.filter(l => l.score).length || 0
                )}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}