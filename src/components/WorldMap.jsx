import { getWorlds } from '../data/lessons';
import { getLessonStatus, getAllProgress } from '../utils/progress';

function Stars({ count, size = 'text-sm' }) {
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

export default function WorldMap({ currentLessonId, onSelectLesson, onClose }) {
  const worlds = getWorlds();
  const progress = getAllProgress();

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">World Map</h2>
              <p className="text-indigo-200">Choose your adventure!</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-white/20 rounded-xl px-4 py-2">
                <span className="text-yellow-300 text-xl">★</span>
                <span className="font-bold ml-1">{progress.totalStars}</span>
              </div>
              <button
                onClick={onClose}
                className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* World List */}
        <div className="p-6 overflow-y-auto max-h-[70vh]">
          {worlds.map((world, worldIndex) => {
            const completedInWorld = world.lessons.filter(l => getLessonStatus(l.id)).length;
            const totalInWorld = world.lessons.length;
            const worldStars = world.lessons.reduce((sum, l) => {
              const status = getLessonStatus(l.id);
              return sum + (status ? status.stars : 0);
            }, 0);
            const maxWorldStars = totalInWorld * 3;

            return (
              <div key={world.name} className="mb-6">
                {/* World Header */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{world.emoji}</span>
                  <h3 className="text-xl font-bold text-gray-800">{world.name}</h3>
                  <div className="flex-1" />
                  <span className="text-sm text-gray-500">
                    {completedInWorld}/{totalInWorld} lessons
                  </span>
                  <span className="text-sm text-yellow-500">
                    ★ {worldStars}/{maxWorldStars}
                  </span>
                </div>

                {/* Lessons Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {world.lessons.map((lesson) => {
                    const status = getLessonStatus(lesson.id);
                    const isLocked = lesson.id > progress.currentLesson;
                    const isCurrent = lesson.id === currentLessonId;

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => !isLocked && onSelectLesson(lesson.id)}
                        disabled={isLocked}
                        className={`p-3 rounded-xl text-left transition-all ${
                          isLocked
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : isCurrent
                              ? 'bg-indigo-100 border-2 border-indigo-400 shadow-md'
                              : status
                                ? 'bg-green-50 hover:bg-green-100 border-2 border-green-200'
                                : 'bg-white hover:bg-gray-50 border-2 border-gray-200'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-xs font-medium ${isLocked ? 'text-gray-400' : 'text-gray-500'}`}>
                            #{lesson.id}
                          </span>
                          {isLocked && <span>🔒</span>}
                          {status && <Stars count={status.stars} />}
                          {isCurrent && !status && <span className="text-xs bg-indigo-500 text-white px-2 py-0.5 rounded-full">Current</span>}
                        </div>
                        <p className={`text-sm font-medium truncate ${isLocked ? 'text-gray-400' : 'text-gray-700'}`}>
                          {lesson.title}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
