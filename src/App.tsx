import { useState } from 'react';
import { LandingScreen } from './components/LandingScreen';
import { Dashboard } from './components/Dashboard';
import { CourseDetail } from './components/CourseDetail';
import { ExerciseScreen } from './components/ExerciseScreen';
import { ProfileScreen } from './components/ProfileScreen';

export type Screen = 'landing' | 'dashboard' | 'course' | 'exercise' | 'profile';

export interface Course {
  id: string;
  name: string;
  icon: string;
  description: string;
  levels: Level[];
  color: string;
}

export interface Level {
  id: number;
  name: string;
  completed: boolean;
  locked: boolean;
  exercises: Exercise[];
  score?: number;
}

export interface Exercise {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [userProgress, setUserProgress] = useState({
    totalXP: 1250,
    currentStreak: 7,
    coursesCompleted: 2,
    level: 5
  });

  const handleStartLearning = () => {
    setCurrentScreen('dashboard');
  };

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
    setCurrentScreen('course');
  };

  const handleLevelSelect = (level: Level) => {
    if (!level.locked) {
      setSelectedLevel(level);
      setCurrentScreen('exercise');
    }
  };

  const handleCompleteExercise = (earnedXP: number) => {
    setUserProgress(prev => ({
      ...prev,
      totalXP: prev.totalXP + earnedXP
    }));
    
    if (selectedCourse && selectedLevel) {
      const updatedCourse = { ...selectedCourse };
      const levelIndex = updatedCourse.levels.findIndex(l => l.id === selectedLevel.id);
      if (levelIndex !== -1) {
        updatedCourse.levels[levelIndex].completed = true;
        if (levelIndex + 1 < updatedCourse.levels.length) {
          updatedCourse.levels[levelIndex + 1].locked = false;
        }
        setSelectedCourse(updatedCourse);
      }
    }
    
    setCurrentScreen('course');
  };

  const handleBack = () => {
    if (currentScreen === 'course') {
      setCurrentScreen('dashboard');
    } else if (currentScreen === 'exercise') {
      setCurrentScreen('course');
    } else if (currentScreen === 'profile') {
      setCurrentScreen('dashboard');
    }
  };

  const handleProfileClick = () => {
    setCurrentScreen('profile');
  };

  return (
    <div className="min-h-screen bg-[#0f1419] flex items-center justify-center">
      <div className="w-full max-w-md min-h-screen bg-[#0f1419] relative shadow-2xl">
        {currentScreen === 'landing' && (
          <LandingScreen onStart={handleStartLearning} />
        )}
        
        {currentScreen === 'dashboard' && (
          <Dashboard 
            onCourseSelect={handleCourseSelect}
            onProfileClick={handleProfileClick}
            userProgress={userProgress}
          />
        )}
        
        {currentScreen === 'course' && selectedCourse && (
          <CourseDetail 
            course={selectedCourse}
            onBack={handleBack}
            onLevelSelect={handleLevelSelect}
          />
        )}
        
        {currentScreen === 'exercise' && selectedLevel && selectedCourse && (
          <ExerciseScreen 
            level={selectedLevel}
            course={selectedCourse}
            onComplete={handleCompleteExercise}
            onBack={handleBack}
          />
        )}
        
        {currentScreen === 'profile' && (
          <ProfileScreen 
            userProgress={userProgress}
            onBack={handleBack}
          />
        )}
      </div>
    </div>
  );
}