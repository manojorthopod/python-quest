// Sound effects using Web Audio API
// Simple synthesized sounds - no external files needed!

let audioContext = null;
let soundEnabled = localStorage.getItem('pythonquest-sound') !== 'false';

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
}

export function isSoundEnabled() {
  return soundEnabled;
}

export function toggleSound() {
  soundEnabled = !soundEnabled;
  localStorage.setItem('pythonquest-sound', soundEnabled.toString());
  return soundEnabled;
}

export function setSoundEnabled(enabled) {
  soundEnabled = enabled;
  localStorage.setItem('pythonquest-sound', enabled.toString());
}

// Play a simple tone
function playTone(frequency, duration, type = 'sine', volume = 0.3) {
  if (!soundEnabled) return;

  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = type;

    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch (e) {
    console.log('Sound not available');
  }
}

// Success sound - happy ascending notes
export function playSuccess() {
  if (!soundEnabled) return;

  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.15, 'sine', 0.2), i * 100);
  });
}

// Error sound - descending buzz
export function playError() {
  if (!soundEnabled) return;

  playTone(200, 0.3, 'sawtooth', 0.15);
}

// Click/tap sound
export function playClick() {
  if (!soundEnabled) return;

  playTone(800, 0.05, 'sine', 0.1);
}

// Hint sound - gentle notification
export function playHint() {
  if (!soundEnabled) return;

  playTone(600, 0.1, 'sine', 0.15);
  setTimeout(() => playTone(800, 0.1, 'sine', 0.15), 100);
}

// Level complete - fanfare
export function playLevelComplete() {
  if (!soundEnabled) return;

  const notes = [
    { freq: 523.25, delay: 0 },     // C5
    { freq: 659.25, delay: 100 },   // E5
    { freq: 783.99, delay: 200 },   // G5
    { freq: 1046.5, delay: 300 },   // C6
    { freq: 1318.5, delay: 400 },   // E6
    { freq: 1568.0, delay: 500 },   // G6
  ];

  notes.forEach(({ freq, delay }) => {
    setTimeout(() => playTone(freq, 0.2, 'sine', 0.2), delay);
  });
}

// Badge earned - special fanfare
export function playBadgeEarned() {
  if (!soundEnabled) return;

  const notes = [
    { freq: 392.0, delay: 0 },      // G4
    { freq: 523.25, delay: 100 },   // C5
    { freq: 659.25, delay: 200 },   // E5
    { freq: 783.99, delay: 300 },   // G5
    { freq: 1046.5, delay: 500 },   // C6
  ];

  notes.forEach(({ freq, delay }) => {
    setTimeout(() => playTone(freq, 0.25, 'triangle', 0.25), delay);
  });
}
