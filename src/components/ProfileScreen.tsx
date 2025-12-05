import { ArrowLeft, Trophy, Star, Flame, Target, Award, Zap } from 'lucide-react';

interface ProfileScreenProps {
  userProgress: {
    totalXP: number;
    currentStreak: number;
    coursesCompleted: number;
    level: number;
  };
  onBack: () => void;
}

export function ProfileScreen({ userProgress, onBack }: ProfileScreenProps) {
  const achievements = [
    { id: 1, name: 'First Steps', description: 'Complete your first lesson', icon: Star, unlocked: true, color: 'from-yellow-500 to-orange-500' },
    { id: 2, name: 'Week Warrior', description: 'Maintain a 7-day streak', icon: Flame, unlocked: true, color: 'from-orange-500 to-red-500' },
    { id: 3, name: 'Quick Learner', description: 'Complete 5 levels', icon: Zap, unlocked: true, color: 'from-blue-500 to-cyan-500' },
    { id: 4, name: 'Perfectionist', description: 'Score 100% on any level', icon: Target, unlocked: false, color: 'from-purple-500 to-pink-500' },
    { id: 5, name: 'Course Master', description: 'Complete an entire course', icon: Award, unlocked: false, color: 'from-green-500 to-emerald-500' },
    { id: 6, name: 'Elite Coder', description: 'Reach level 10', icon: Trophy, unlocked: false, color: 'from-indigo-500 to-purple-500' },
  ];

  const stats = [
    { label: 'Total XP', value: userProgress.totalXP.toLocaleString(), icon: Star, color: 'text-yellow-400' },
    { label: 'Current Streak', value: `${userProgress.currentStreak} days`, icon: Flame, color: 'text-orange-400' },
    { label: 'Courses Done', value: userProgress.coursesCompleted, icon: Trophy, color: 'text-purple-400' },
    { label: 'Current Level', value: userProgress.level, icon: Target, color: 'text-blue-400' },
  ];

  const nextLevelXP = userProgress.level * 250;
  const currentLevelXP = userProgress.totalXP % nextLevelXP;
  const levelProgress = (currentLevelXP / nextLevelXP) * 100;

  return (
    <div className="min-h-screen bg-[#0f1419]">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 px-6 pt-8 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center mb-6 hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>

          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 border-4 border-white/30">
              <span className="text-3xl text-white">{userProgress.level}</span>
            </div>
            <h1 className="text-2xl text-white mb-2">Code Explorer</h1>
            <p className="text-white/80 mb-6">Learning since November 2024</p>

            {/* Level Progress */}
            <div className="w-full max-w-xs">
              <div className="flex items-center justify-between text-sm text-white/80 mb-2">
                <span>Level {userProgress.level}</span>
                <span>{currentLevelXP} / {nextLevelXP} XP</span>
              </div>
              <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white/90 rounded-full transition-all duration-500"
                  style={{ width: `${levelProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="px-6 -mt-16 relative z-10">
        <div className="grid grid-cols-2 gap-3 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10"
              >
                <Icon className={`w-5 h-5 ${stat.color} mb-3`} />
                <p className="text-sm text-slate-400 mb-1">{stat.label}</p>
                <p className="text-2xl text-white">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Achievements */}
        <div className="mb-8">
          <h2 className="text-xl text-white mb-4">Achievements</h2>
          <div className="grid grid-cols-2 gap-3">
            {achievements.map((achievement) => {
              const Icon = achievement.icon;
              return (
                <div
                  key={achievement.id}
                  className={`rounded-xl p-4 border ${
                    achievement.unlocked
                      ? 'bg-white/5 border-white/10'
                      : 'bg-white/[0.02] border-white/5 opacity-50'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${
                      achievement.unlocked
                        ? `bg-gradient-to-br ${achievement.color}`
                        : 'bg-white/5'
                    }`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-white text-sm mb-1">{achievement.name}</h3>
                  <p className="text-xs text-slate-400">{achievement.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Activity Summary */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 mb-8">
          <h3 className="text-white mb-4">This Week</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Lessons completed</span>
              <span className="text-white">12</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Study time</span>
              <span className="text-white">2h 45m</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">XP earned</span>
              <span className="text-white">+350</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
