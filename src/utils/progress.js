// Progress tracking utility - saves to localStorage

const STORAGE_KEY = 'pythonquest-progress-v2';

function getProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : getDefaultProgress();
  } catch {
    return getDefaultProgress();
  }
}

function getDefaultProgress() {
  return {
    currentLesson: 1,
    completedLessons: {},  // { lessonId: { stars: 3, hintsUsed: 0 } }
    totalStars: 0,
    badges: [],
    streak: 0,
    lastPlayedDate: null,
  };
}

function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save progress:', e);
  }
}

// Mark a lesson as complete with star rating
export function completeLesson(lessonId, hintsUsed) {
  const progress = getProgress();

  // Calculate stars: 0 hints = 3 stars, 1-2 hints = 2 stars, 3+ hints = 1 star
  let stars = 3;
  if (hintsUsed >= 3) {
    stars = 1;
  } else if (hintsUsed >= 1) {
    stars = 2;
  }

  // Only update if better than previous attempt or first time
  const previous = progress.completedLessons[lessonId];
  if (!previous || stars > previous.stars) {
    // Update total stars
    if (previous) {
      progress.totalStars -= previous.stars;
    }
    progress.totalStars += stars;

    progress.completedLessons[lessonId] = { stars, hintsUsed };
  }

  // Update current lesson if this is a new completion
  if (lessonId >= progress.currentLesson) {
    progress.currentLesson = lessonId + 1;
  }

  // Update streak
  const today = new Date().toDateString();
  if (progress.lastPlayedDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (progress.lastPlayedDate === yesterday) {
      progress.streak += 1;
    } else {
      progress.streak = 1;
    }
    progress.lastPlayedDate = today;
  }

  // Check for new badges
  progress.badges = checkBadges(progress);

  saveProgress(progress);
  return { stars, isNewBadge: false, progress };
}

// Get lesson completion status
export function getLessonStatus(lessonId) {
  const progress = getProgress();
  return progress.completedLessons[lessonId] || null;
}

// Get current lesson ID
export function getCurrentLesson() {
  return getProgress().currentLesson;
}

// Get total stars earned
export function getTotalStars() {
  return getProgress().totalStars;
}

// Get all progress data
export function getAllProgress() {
  return getProgress();
}

// Reset progress (for "play again")
export function resetProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('pythonquest-started');
  } catch (e) {
    console.warn('Failed to reset progress:', e);
  }
}

// Badge definitions and checker
const BADGE_DEFINITIONS = [
  { id: 'first_code', name: 'First Code', emoji: '🎉', description: 'Complete your first lesson', check: (p) => Object.keys(p.completedLessons).length >= 1 },
  { id: 'five_lessons', name: 'Getting Started', emoji: '🌟', description: 'Complete 5 lessons', check: (p) => Object.keys(p.completedLessons).length >= 5 },
  { id: 'ten_lessons', name: 'Rising Star', emoji: '⭐', description: 'Complete 10 lessons', check: (p) => Object.keys(p.completedLessons).length >= 10 },
  { id: 'all_basics', name: 'Python Basics Master', emoji: '🐍', description: 'Complete all Python Basics lessons', check: (p) => [1, 2, 3].every(id => p.completedLessons[id]) },
  { id: 'loop_master', name: 'Loop Master', emoji: '🔁', description: 'Complete all Loop lessons', check: (p) => [12, 13, 14, 15, 16].every(id => p.completedLessons[id]) },
  { id: 'function_wizard', name: 'Function Wizard', emoji: '🧙', description: 'Complete all Function lessons', check: (p) => [17, 18, 19, 20].every(id => p.completedLessons[id]) },
  { id: 'perfect_five', name: 'Perfectionist', emoji: '💎', description: 'Get 3 stars on 5 lessons', check: (p) => Object.values(p.completedLessons).filter(l => l.stars === 3).length >= 5 },
  { id: 'streak_three', name: 'On Fire', emoji: '🔥', description: 'Play 3 days in a row', check: (p) => p.streak >= 3 },
  { id: 'streak_seven', name: 'Dedicated Coder', emoji: '💪', description: 'Play 7 days in a row', check: (p) => p.streak >= 7 },
  { id: 'game_dev', name: 'Game Developer', emoji: '🎮', description: 'Complete all Mini Projects', check: (p) => [21, 22, 23].every(id => p.completedLessons[id]) },
  { id: 'completionist', name: 'Python Champion', emoji: '🏆', description: 'Complete all 23 lessons', check: (p) => Object.keys(p.completedLessons).length >= 23 },
];

function checkBadges(progress) {
  const earnedBadges = [];
  for (const badge of BADGE_DEFINITIONS) {
    if (badge.check(progress)) {
      earnedBadges.push(badge.id);
    }
  }
  return earnedBadges;
}

export function getBadges() {
  const progress = getProgress();
  return BADGE_DEFINITIONS.map(badge => ({
    ...badge,
    earned: progress.badges.includes(badge.id),
  }));
}

export function getStreak() {
  return getProgress().streak;
}
