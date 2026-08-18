// Web Audio API sound effects
const audioCtx = typeof window !== 'undefined' ? new (window.AudioContext || (window as any).webkitAudioContext)() : null;

function ensureContext() {
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.15) {
  if (!audioCtx) return;
  ensureContext();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
  gain.gain.setValueAtTime(volume, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + duration);
}

export function playCorrectSound() {
  if (!audioCtx) return;
  ensureContext();
  // Happy ascending notes
  playTone(523, 0.15, 'sine', 0.12); // C5
  setTimeout(() => playTone(659, 0.15, 'sine', 0.12), 100); // E5
  setTimeout(() => playTone(784, 0.3, 'sine', 0.12), 200); // G5
}

export function playWrongSound() {
  if (!audioCtx) return;
  ensureContext();
  // Gentle low tone
  playTone(300, 0.2, 'sine', 0.08);
  setTimeout(() => playTone(250, 0.3, 'sine', 0.08), 150);
}

export function playComboSound() {
  if (!audioCtx) return;
  ensureContext();
  // Exciting ascending arpeggio
  const notes = [523, 659, 784, 1047];
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.2, 'sine', 0.1), i * 80);
  });
}

export function playStageCompleteSound() {
  if (!audioCtx) return;
  ensureContext();
  // Fanfare
  const notes = [523, 659, 784, 1047, 784, 1047];
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.25, 'triangle', 0.1), i * 120);
  });
}

export function playClickSound() {
  if (!audioCtx) return;
  ensureContext();
  playTone(800, 0.08, 'sine', 0.06);
}

export function playHintSound() {
  if (!audioCtx) return;
  ensureContext();
  playTone(600, 0.15, 'sine', 0.08);
  setTimeout(() => playTone(700, 0.15, 'sine', 0.08), 120);
}

// Simple background music using oscillators
let bgMusicInterval: ReturnType<typeof setInterval> | null = null;
let bgMusicPlaying = false;

const melodyNotes = [
  392, 440, 494, 523, 494, 440, 392, 330,
  349, 392, 440, 494, 440, 392, 349, 330,
  294, 330, 349, 392, 440, 392, 349, 330,
  262, 294, 330, 349, 392, 349, 330, 294,
];

export function startBackgroundMusic() {
  if (bgMusicPlaying || !audioCtx) return;
  bgMusicPlaying = true;
  let noteIndex = 0;
  
  bgMusicInterval = setInterval(() => {
    if (!bgMusicPlaying) return;
    ensureContext();
    const freq = melodyNotes[noteIndex % melodyNotes.length];
    playTone(freq, 0.4, 'sine', 0.03);
    noteIndex++;
  }, 500);
}

export function stopBackgroundMusic() {
  bgMusicPlaying = false;
  if (bgMusicInterval) {
    clearInterval(bgMusicInterval);
    bgMusicInterval = null;
  }
}

export function toggleBackgroundMusic(on: boolean) {
  if (on) startBackgroundMusic();
  else stopBackgroundMusic();
}
