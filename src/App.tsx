import { useState, useEffect } from 'react';
import { useStore } from './store/useStore';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { CoursePage } from './pages/CoursePage';
import { LessonPage } from './pages/LessonPage';
import { type Lesson, lessonsData } from './data/lessons';
import { CanvasBackground } from './components/CanvasBackground';

function App() {
  const { theme, currentLessonId } = useStore();
  const [currentTab, setCurrentTab] = useState<string>('landing');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  // Sync theme with HTML tag
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Set default active lesson on load if none selected
  useEffect(() => {
    if (!selectedLesson) {
      const active = lessonsData.find(l => l.id === currentLessonId) || lessonsData[0];
      setSelectedLesson(active);
    }
  }, [currentLessonId, selectedLesson]);

  const renderContent = () => {
    switch (currentTab) {
      case 'landing':
        return <LandingPage setCurrentTab={setCurrentTab} />;
      case 'dashboard':
        return (
          <Dashboard 
            setCurrentTab={setCurrentTab} 
            setSelectedLesson={setSelectedLesson} 
          />
        );
      case 'courses':
        return (
          <CoursePage 
            setCurrentTab={setCurrentTab} 
            setSelectedLesson={setSelectedLesson} 
          />
        );
      case 'lesson':
        return selectedLesson ? (
          <LessonPage 
            lesson={selectedLesson} 
            setCurrentTab={setCurrentTab} 
            setSelectedLesson={setSelectedLesson} 
          />
        ) : (
          <CoursePage 
            setCurrentTab={setCurrentTab} 
            setSelectedLesson={setSelectedLesson} 
          />
        );
      default:
        return <LandingPage setCurrentTab={setCurrentTab} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-300 ${
      theme === 'dark' ? 'text-slate-100' : 'text-slate-900'
    }`}>
      <CanvasBackground />
      <div>
        <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />
        <main className="transition-opacity duration-300">
          {renderContent()}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;
