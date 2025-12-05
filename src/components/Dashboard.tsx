import { Code2, Database, Cpu, Globe, User, Trophy, Flame, Star } from 'lucide-react';
import type { Course } from '../App';

interface DashboardProps {
  onCourseSelect: (course: Course) => void;
  onProfileClick: () => void;
  userProgress: {
    totalXP: number;
    currentStreak: number;
    coursesCompleted: number;
    level: number;
  };
}

const courses: Course[] = [
  {
    id: 'algorithms',
    name: 'Algorithms & Data Structures',
    icon: 'cpu',
    description: 'Master essential algorithms and data structures',
    color: 'from-blue-500 to-cyan-500',
    levels: [
      {
        id: 1,
        name: 'Arrays & Strings',
        completed: true,
        locked: false,
        score: 95,
        exercises: [
          {
            id: 'a1',
            question: 'What is the time complexity of accessing an array element by index?',
            options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
            correctAnswer: 0,
            explanation: 'Array access by index is O(1) because arrays store elements in contiguous memory locations.'
          }
        ]
      },
      {
        id: 2,
        name: 'Linked Lists',
        completed: true,
        locked: false,
        score: 88,
        exercises: [
          {
            id: 'a2',
            question: 'What is the main advantage of a linked list over an array?',
            options: ['Faster access', 'Dynamic size', 'Less memory', 'Better cache'],
            correctAnswer: 1,
            explanation: 'Linked lists can grow and shrink dynamically without reallocating memory.'
          }
        ]
      },
      {
        id: 3,
        name: 'Stacks & Queues',
        completed: false,
        locked: false,
        exercises: [
          {
            id: 'a3',
            question: 'Which data structure uses LIFO (Last In, First Out) principle?',
            options: ['Queue', 'Stack', 'Array', 'Tree'],
            correctAnswer: 1,
            explanation: 'Stack follows LIFO - the last element added is the first one to be removed.'
          }
        ]
      },
      {
        id: 4,
        name: 'Trees & Graphs',
        completed: false,
        locked: true,
        exercises: []
      }
    ]
  },
  {
    id: 'javascript',
    name: 'Modern JavaScript',
    icon: 'code',
    description: 'Deep dive into ES6+ features and patterns',
    color: 'from-yellow-500 to-orange-500',
    levels: [
      {
        id: 1,
        name: 'Arrow Functions',
        completed: true,
        locked: false,
        score: 92,
        exercises: [
          {
            id: 'j1',
            question: 'What is the main difference between arrow functions and regular functions?',
            options: ['Syntax only', 'this binding', 'Performance', 'Return type'],
            correctAnswer: 1,
            explanation: 'Arrow functions do not have their own "this" binding - they inherit it from the parent scope.'
          }
        ]
      },
      {
        id: 2,
        name: 'Promises & Async',
        completed: false,
        locked: false,
        exercises: [
          {
            id: 'j2',
            question: 'What does the await keyword do?',
            options: ['Stops execution', 'Pauses until Promise resolves', 'Creates a Promise', 'Catches errors'],
            correctAnswer: 1,
            explanation: 'await pauses execution until the Promise is resolved and returns the resolved value.'
          }
        ]
      },
      {
        id: 3,
        name: 'Destructuring',
        completed: false,
        locked: true,
        exercises: []
      }
    ]
  },
  {
    id: 'database',
    name: 'Database Design',
    icon: 'database',
    description: 'Learn SQL and database optimization',
    color: 'from-green-500 to-emerald-500',
    levels: [
      {
        id: 1,
        name: 'SQL Basics',
        completed: false,
        locked: false,
        exercises: [
          {
            id: 'd1',
            question: 'Which SQL command is used to retrieve data from a database?',
            options: ['GET', 'SELECT', 'FETCH', 'RETRIEVE'],
            correctAnswer: 1,
            explanation: 'SELECT is the standard SQL command for querying and retrieving data from tables.'
          }
        ]
      },
      {
        id: 2,
        name: 'Joins & Relations',
        completed: false,
        locked: true,
        exercises: []
      }
    ]
  },
  {
    id: 'web',
    name: 'Web APIs',
    icon: 'globe',
    description: 'Build and consume RESTful APIs',
    color: 'from-purple-500 to-pink-500',
    levels: [
      {
        id: 1,
        name: 'REST Fundamentals',
        completed: false,
        locked: false,
        exercises: [
          {
            id: 'w1',
            question: 'Which HTTP method is used to update a resource?',
            options: ['GET', 'POST', 'PUT', 'DELETE'],
            correctAnswer: 2,
            explanation: 'PUT is typically used to update existing resources in RESTful APIs.'
          }
        ]
      },
      {
        id: 2,
        name: 'Authentication',
        completed: false,
        locked: true,
        exercises: []
      }
    ]
  }
];

export function Dashboard({ onCourseSelect, onProfileClick, userProgress }: DashboardProps) {
  const getIcon = (iconName: string) => {
    const icons: Record<string, any> = {
      cpu: Cpu,
      code: Code2,
      database: Database,
      globe: Globe
    };
    const Icon = icons[iconName] || Code2;
    return <Icon className="w-6 h-6" />;
  };

  return (
    <div className="min-h-screen bg-[#0f1419]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#1a1f2e] to-[#0f1419] px-6 pt-8 pb-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl text-white mb-1">Welcome back!</h1>
            <p className="text-slate-400">Continue your learning journey</p>
          </div>
          <button
            onClick={onProfileClick}
            className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg"
          >
            <User className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-xs text-slate-400">XP</span>
            </div>
            <p className="text-xl text-white">{userProgress.totalXP}</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-4 h-4 text-orange-400" />
              <span className="text-xs text-slate-400">Streak</span>
            </div>
            <p className="text-xl text-white">{userProgress.currentStreak} days</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-4 h-4 text-purple-400" />
              <span className="text-xs text-slate-400">Level</span>
            </div>
            <p className="text-xl text-white">{userProgress.level}</p>
          </div>
        </div>
      </div>

      {/* Courses Section */}
      <div className="px-6 mt-8">
        <h2 className="text-xl text-white mb-4">Your Courses</h2>
        <div className="space-y-4">
          {courses.map((course) => {
            const completedLevels = course.levels.filter(l => l.completed).length;
            const totalLevels = course.levels.length;
            const progress = (completedLevels / totalLevels) * 100;

            return (
              <button
                key={course.id}
                onClick={() => onCourseSelect(course)}
                className="w-full bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 hover:bg-white/10 transition-all hover:scale-[1.02] active:scale-[0.98] text-left group"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${course.color} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    {getIcon(course.icon)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white mb-1">{course.name}</h3>
                    <p className="text-sm text-slate-400 mb-3">{course.description}</p>
                    
                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">
                          {completedLevels} of {totalLevels} levels completed
                        </span>
                        <span className="text-slate-400">{Math.round(progress)}%</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${course.color} rounded-full transition-all duration-500`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}