import { useState, useEffect, useCallback } from 'react';
import Lesson from './components/Lesson';
import WorldMap from './components/WorldMap';
import Badges from './components/Badges';
import { getLesson, getTotalLessons } from './data/lessons';
import { loadPyodide } from './utils/pythonRunner';
import { getAllProgress, resetProgress, getTotalStars, getStreak } from './utils/progress';
import { isSoundEnabled, toggleSound } from './utils/sounds';

// Helper to safely access localStorage
function safeLocalStorage(operation, key, value) {
  try {
    if (operation === 'get') {
      return localStorage.getItem(key);
    } else if (operation === 'set') {
      localStorage.setItem(key, value);
      return true;
    } else if (operation === 'remove') {
      localStorage.removeItem(key);
      return true;
    }
  } catch (e) {
    console.warn('localStorage not available:', e);
    return null;
  }
}

function App() {
  const [currentLessonId, setCurrentLessonId] = useState(() => {
    const progress = getAllProgress();
    return progress.currentLesson;
  });
  const [pyodideReady, setPyodideReady] = useState(false);
  const [showWelcome, setShowWelcome] = useState(() => {
    return !safeLocalStorage('get', 'pythonquest-started');
  });
  const [showWorldMap, setShowWorldMap] = useState(false);
  const [showBadges, setShowBadges] = useState(false);
  const [totalStars, setTotalStars] = useState(getTotalStars());
  const [streak, setStreak] = useState(getStreak());
  const [soundOn, setSoundOn] = useState(isSoundEnabled());
  // FIX: Store progress in state to make it reactive
  const [progressData, setProgressData] = useState(getAllProgress());

  const currentLesson = getLesson(currentLessonId);
  const totalLessons = getTotalLessons();

  // Load Pyodide on mount
  useEffect(() => {
    loadPyodide().then(() => {
      setPyodideReady(true);
    });
  }, []);

  // FIX: Direct state updates instead of using refreshStats helper
  const handleLessonComplete = useCallback(() => {
    // Immediately read and update all stats from localStorage
    const newTotalStars = getTotalStars();
    const newStreak = getStreak();
    const newProgress = getAllProgress();

    setTotalStars(newTotalStars);
    setStreak(newStreak);
    setProgressData(newProgress);

    const nextId = currentLessonId + 1;
    if (nextId <= totalLessons) {
      setCurrentLessonId(nextId);
    } else {
      setCurrentLessonId(totalLessons + 1); // Show completion screen
    }
  }, [currentLessonId, totalLessons]);

  const handleSelectLesson = (lessonId) => {
    setCurrentLessonId(lessonId);
    setShowWorldMap(false);
    // Refresh stats when selecting a lesson
    setTotalStars(getTotalStars());
    setProgressData(getAllProgress());
  };

  const startAdventure = () => {
    setShowWelcome(false);
    safeLocalStorage('set', 'pythonquest-started', 'true');
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to start over? All progress will be lost!')) {
      resetProgress();
      setCurrentLessonId(1);
      setTotalStars(0);
      setStreak(0);
      setProgressData(getAllProgress());
    }
  };

  // Welcome Screen
  if (showWelcome) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white/95 backdrop-blur rounded-3xl shadow-2xl p-8 max-w-lg text-center animate-bounce-in">
          <div className="text-8xl mb-6">🐍</div>
          <h1 className="text-4xl font-bold text-indigo-600 mb-4">
            Python Quest
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Learn to code by solving fun challenges!
          </p>
          <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl p-6 mb-6">
            <p className="text-gray-700">
              You'll learn to make the computer do amazing things using Python - a real programming language used by scientists, game makers, and app developers!
            </p>
          </div>
          <div className="text-left bg-amber-50 rounded-xl p-4 mb-6">
            <h3 className="font-bold text-amber-700 mb-2">What you'll learn:</h3>
            <ul className="text-amber-800 space-y-1">
              <li>🐍 Python Basics</li>
              <li>🔢 Numbers & Variables</li>
              <li>❓ Making Decisions</li>
              <li>🔁 Loops</li>
              <li>🧠 Functions</li>
              <li>🎮 Mini Projects</li>
            </ul>
          </div>
          <button
            onClick={startAdventure}
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold text-xl py-4 px-8 rounded-2xl hover:from-indigo-600 hover:to-purple-600 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Your Adventure! 🚀
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      {/* World Map Modal */}
      {showWorldMap && (
        <WorldMap
          currentLessonId={currentLessonId}
          onSelectLesson={handleSelectLesson}
          onClose={() => setShowWorldMap(false)}
        />
      )}

      {/* Badges Modal */}
      {showBadges && (
        <Badges onClose={() => setShowBadges(false)} />
      )}

      {/* Header */}
      <header className="max-w-4xl mx-auto mb-8">
        <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg p-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl">🐍</span>
              <h1 className="text-2xl font-bold text-indigo-600">Python Quest</h1>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              {/* Stats */}
              <button
                onClick={() => setShowBadges(true)}
                className="flex items-center gap-2 bg-amber-100 hover:bg-amber-200 text-amber-700 px-3 py-2 rounded-xl transition-colors"
              >
                <span className="text-yellow-500">★</span>
                <span className="font-bold">{totalStars}</span>
              </button>

              {streak > 0 && (
                <div className="flex items-center gap-1 bg-orange-100 text-orange-700 px-3 py-2 rounded-xl">
                  <span>🔥</span>
                  <span className="font-bold">{streak}</span>
                </div>
              )}

              {/* Sound Toggle */}
              <button
                onClick={() => {
                  const newState = toggleSound();
                  setSoundOn(newState);
                }}
                className={`p-2 rounded-xl transition-colors ${
                  soundOn ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'
                }`}
                title={soundOn ? 'Sound on' : 'Sound off'}
              >
                {soundOn ? '🔊' : '🔇'}
              </button>

              {/* World Map Button */}
              <button
                onClick={() => setShowWorldMap(true)}
                className="flex items-center gap-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-3 py-2 rounded-xl transition-colors"
              >
                <span>🗺️</span>
                <span className="font-medium hidden sm:inline">Map</span>
              </button>

              {/* Progress */}
              <div className="hidden sm:block">
                <div className="text-sm text-gray-500 mb-1">
                  Lesson {Math.min(currentLessonId, totalLessons)} of {totalLessons}
                </div>
                <div className="w-32 h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500"
                    style={{ width: `${Math.min((Object.keys(progressData.completedLessons).length / totalLessons) * 100, 100)}%` }}
                  />
                </div>
              </div>

              {/* Pyodide Status */}
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                pyodideReady
                  ? 'bg-green-100 text-green-700'
                  : 'bg-amber-100 text-amber-700'
              }`}>
                {pyodideReady ? '✓ Ready' : '⏳ Loading...'}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {currentLesson ? (
        <Lesson
          key={currentLesson.id}
          lesson={currentLesson}
          onComplete={handleLessonComplete}
          pyodideReady={pyodideReady}
        />
      ) : (
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/95 backdrop-blur rounded-3xl shadow-2xl p-8 text-center animate-bounce-in">
            <div className="text-8xl mb-6">🏆</div>
            <h2 className="text-4xl font-bold text-indigo-600 mb-4">
              Congratulations!
            </h2>
            <p className="text-xl text-gray-600 mb-2">
              You've completed all {totalLessons} lessons!
            </p>
            <p className="text-lg text-gray-500 mb-6">
              You earned <span className="text-yellow-500 font-bold">★ {totalStars}</span> stars!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowBadges(true)}
                className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-lg py-3 px-6 rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all transform hover:scale-105 shadow-lg"
              >
                View Badges 🏅
              </button>
              <button
                onClick={() => setShowWorldMap(true)}
                className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold text-lg py-3 px-6 rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all transform hover:scale-105 shadow-lg"
              >
                Replay Lessons 🔄
              </button>
              <button
                onClick={handleReset}
                className="bg-gray-200 text-gray-600 font-bold text-lg py-3 px-6 rounded-xl hover:bg-gray-300 transition-all"
              >
                Start Over
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="max-w-4xl mx-auto mt-8 text-center text-white/70 text-sm">
        Made with ❤️ for young coders
      </footer>
    </div>
  );
}

export default App;
