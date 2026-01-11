import { getBadges, getStreak, getTotalStars } from '../utils/progress';
import { getTotalLessons } from '../data/lessons';

export default function Badges({ onClose }) {
  const badges = getBadges();
  const streak = getStreak();
  const totalStars = getTotalStars();
  const maxStars = getTotalLessons() * 3;
  const earnedBadges = badges.filter(b => b.earned);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Achievements</h2>
              <p className="text-amber-200">Your badges and stats!</p>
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

        {/* Stats */}
        <div className="p-6 bg-gradient-to-r from-amber-50 to-orange-50">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
              <div className="text-3xl mb-1">⭐</div>
              <div className="text-2xl font-bold text-amber-600">{totalStars}</div>
              <div className="text-sm text-gray-500">of {maxStars} Stars</div>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
              <div className="text-3xl mb-1">🔥</div>
              <div className="text-2xl font-bold text-orange-600">{streak}</div>
              <div className="text-sm text-gray-500">Day Streak</div>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
              <div className="text-3xl mb-1">🏅</div>
              <div className="text-2xl font-bold text-yellow-600">{earnedBadges.length}</div>
              <div className="text-sm text-gray-500">of {badges.length} Badges</div>
            </div>
          </div>
        </div>

        {/* Badges Grid */}
        <div className="p-6 overflow-y-auto max-h-[50vh]">
          <h3 className="text-lg font-bold text-gray-700 mb-4">Badges</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`p-4 rounded-xl text-center transition-all ${
                  badge.earned
                    ? 'bg-gradient-to-br from-amber-100 to-yellow-100 border-2 border-amber-300 shadow-md'
                    : 'bg-gray-100 border-2 border-gray-200 opacity-50'
                }`}
              >
                <div className={`text-4xl mb-2 ${badge.earned ? '' : 'grayscale'}`}>
                  {badge.earned ? badge.emoji : '🔒'}
                </div>
                <h4 className={`font-bold ${badge.earned ? 'text-amber-700' : 'text-gray-500'}`}>
                  {badge.name}
                </h4>
                <p className={`text-xs mt-1 ${badge.earned ? 'text-amber-600' : 'text-gray-400'}`}>
                  {badge.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
