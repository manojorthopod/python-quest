import { useState, useEffect, useRef } from 'react';
import CodeEditor from './CodeEditor';
import Confetti from './Confetti';
import { runPython } from '../utils/pythonRunner';
import { completeLesson, getLessonStatus } from '../utils/progress';
import { playSuccess, playError, playHint } from '../utils/sounds';

function Stars({ count, size = 'text-2xl' }) {
  return (
    <span className={size}>
      {[1, 2, 3].map(i => (
        <span key={i} className={i <= count ? 'text-yellow-400' : 'text-gray-300'}>
          ★
        </span>
      ))}
    </span>
  );
}

export default function Lesson({ lesson, onComplete, pyodideReady }) {
  const [code, setCode] = useState(lesson.challenge.starterCode);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [currentHint, setCurrentHint] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [earnedStars, setEarnedStars] = useState(0);

  // Use refs to access current values in event handlers
  const codeRef = useRef(code);
  const hintsUsedRef = useRef(hintsUsed);

  useEffect(() => {
    codeRef.current = code;
  }, [code]);

  useEffect(() => {
    hintsUsedRef.current = hintsUsed;
  }, [hintsUsed]);

  // Check if lesson was already completed
  const previousStatus = getLessonStatus(lesson.id);

  // Reset state when lesson changes
  useEffect(() => {
    setCode(lesson.challenge.starterCode);
    setOutput('');
    setError('');
    setIsSuccess(false);
    setShowHints(false);
    setCurrentHint(0);
    setHintsUsed(0);
    setEarnedStars(0);
  }, [lesson.id, lesson.challenge.starterCode]);

  // Run code function
  const handleRun = async () => {
    if (!pyodideReady) {
      setError("Python is still loading... Just a moment!");
      return;
    }

    if (isRunning) return;

    setIsRunning(true);
    setError('');
    setOutput('');
    setIsSuccess(false);

    try {
      const result = await runPython(code);

      if (result.success) {
        setOutput(result.output);

        // Check if the challenge is completed
        const passed = lesson.challenge.validation(result.output);

        if (passed) {
          setIsSuccess(true);
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 100);
          playSuccess();

          // Save progress and get stars
          const { stars } = completeLesson(lesson.id, hintsUsed);
          setEarnedStars(stars);
        }
      } else {
        setError(result.error || 'Something went wrong');
        playError();
      }
    } catch (err) {
      setError('Failed to run code: ' + err.message);
      playError();
    } finally {
      setIsRunning(false);
    }
  };

  // Keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pyodideReady, code, lesson, hintsUsed, isRunning]);

  const showNextHint = () => {
    playHint();
    if (!showHints) {
      setShowHints(true);
      setHintsUsed(1);
    } else if (currentHint < lesson.challenge.hints.length - 1) {
      setCurrentHint(prev => prev + 1);
      setHintsUsed(prev => prev + 1);
    }
  };

  const showAnotherHint = () => {
    playHint();
    setCurrentHint(prev => prev + 1);
    setHintsUsed(prev => prev + 1);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Confetti show={showConfetti} />

      {/* Lesson Header */}
      <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6 mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{lesson.worldEmoji}</span>
            <span className="text-indigo-600 font-semibold">{lesson.world}</span>
          </div>
          {previousStatus && (
            <div className="flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full">
              <span className="text-sm">Best:</span>
              <Stars count={previousStatus.stars} size="text-lg" />
            </div>
          )}
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-3">{lesson.title}</h2>
        <p className="text-lg text-gray-600">{lesson.description}</p>
      </div>

      {/* Example */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl shadow-xl p-6 mb-6 text-white">
        <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
          <span>💡</span> Example
        </h3>
        <pre className="bg-gray-900 rounded-xl p-4 font-mono text-lg overflow-x-auto mb-3 whitespace-pre-wrap">
          {lesson.example.code}
        </pre>
        <p className="text-emerald-100">{lesson.example.explanation}</p>
      </div>

      {/* Challenge */}
      <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6 mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
          <span>🎯</span> Your Challenge
        </h3>
        <p className="text-lg text-gray-700 mb-4 p-4 bg-amber-50 border-2 border-amber-200 rounded-xl">
          {lesson.challenge.instructions}
        </p>

        {/* Code Editor */}
        <CodeEditor code={code} onChange={setCode} disabled={isRunning} />

        {/* Action Buttons */}
        <div className="flex gap-4 mt-4">
          <button
            onClick={handleRun}
            disabled={isRunning || !pyodideReady}
            className={`flex-1 py-4 px-6 rounded-xl font-bold text-lg transition-all transform hover:scale-105 ${
              isRunning || !pyodideReady
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg hover:shadow-xl'
            }`}
          >
            {isRunning ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Running...
              </span>
            ) : !pyodideReady ? (
              'Loading Python...'
            ) : (
              <>▶️ Run Code <span className="text-sm opacity-75">(Ctrl+Enter)</span></>
            )}
          </button>

          <button
            onClick={showNextHint}
            disabled={showHints && currentHint >= lesson.challenge.hints.length - 1}
            className={`py-4 px-6 rounded-xl font-bold text-lg transition-all ${
              showHints && currentHint >= lesson.challenge.hints.length - 1
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
            }`}
          >
            💡 Hint {showHints ? `(${currentHint + 1}/${lesson.challenge.hints.length})` : ''}
          </button>
        </div>

        {/* Star Preview */}
        {!isSuccess && (
          <div className="mt-4 text-center text-gray-500">
            <span className="text-sm">
              Complete without hints for <Stars count={3} size="text-sm" /> •
              1-2 hints for <Stars count={2} size="text-sm" /> •
              3+ hints for <Stars count={1} size="text-sm" />
            </span>
          </div>
        )}

        {/* Hints */}
        {showHints && (
          <div className="mt-4 p-4 bg-amber-50 border-2 border-amber-200 rounded-xl">
            <p className="text-amber-800 font-medium">
              💡 Hint {currentHint + 1}: {lesson.challenge.hints[currentHint]}
            </p>
            {currentHint < lesson.challenge.hints.length - 1 && (
              <button
                onClick={showAnotherHint}
                className="mt-2 text-amber-600 hover:text-amber-800 underline"
              >
                Need another hint?
              </button>
            )}
          </div>
        )}
      </div>

      {/* Output */}
      {(output || error) && (
        <div className={`rounded-2xl shadow-xl p-6 mb-6 ${
          error
            ? 'bg-red-50 border-2 border-red-200'
            : isSuccess
              ? 'bg-green-50 border-2 border-green-300'
              : 'bg-gray-50 border-2 border-gray-200'
        }`}>
          <h3 className={`text-xl font-bold mb-3 ${
            error ? 'text-red-700' : isSuccess ? 'text-green-700' : 'text-gray-700'
          }`}>
            {error ? '❌ Oops!' : isSuccess ? '🎉 Output' : '📤 Output'}
          </h3>

          {output && (
            <pre className="bg-white rounded-xl p-4 font-mono text-lg border border-gray-200 whitespace-pre-wrap">
              {output}
            </pre>
          )}

          {error && (
            <p className="text-red-600 text-lg">{error}</p>
          )}
        </div>
      )}

      {/* Success Message */}
      {isSuccess && (
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl shadow-xl p-6 text-white animate-bounce-in">
          <div className="text-center">
            <div className="text-5xl mb-4">
              <Stars count={earnedStars} size="text-5xl" />
            </div>
            <h3 className="text-2xl font-bold mb-2">{lesson.challenge.successMessage}</h3>
            <p className="text-green-100 mb-4">
              {earnedStars === 3 && "Perfect! No hints needed! 🌟"}
              {earnedStars === 2 && "Great job with just a little help!"}
              {earnedStars === 1 && "You did it! Practice makes perfect!"}
            </p>
            <button
              onClick={onComplete}
              className="mt-2 bg-white text-green-600 font-bold py-3 px-8 rounded-xl hover:bg-green-50 transition-all transform hover:scale-105 shadow-lg"
            >
              Next Lesson →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
