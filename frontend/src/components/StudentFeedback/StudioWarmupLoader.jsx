import { useEffect, useRef, useState } from 'react';
import { Music } from 'lucide-react';

const WHITE_KEYS = [
  { note: 'C4', label: 'C', freq: 261.63 },
  { note: 'D4', label: 'D', freq: 293.66 },
  { note: 'E4', label: 'E', freq: 329.63 },
  { note: 'F4', label: 'F', freq: 349.23 },
  { note: 'G4', label: 'G', freq: 392.0 },
  { note: 'A4', label: 'A', freq: 440.0 },
  { note: 'B4', label: 'B', freq: 493.88 },
  { note: 'C5', label: 'C', freq: 523.25 },
];

const BLACK_KEYS = [
  { note: 'C#4', freq: 277.18, leftPercent: 9.5 },
  { note: 'D#4', freq: 311.13, leftPercent: 22.0 },
  { note: 'F#4', freq: 369.99, leftPercent: 47.0 },
  { note: 'G#4', freq: 415.3, leftPercent: 59.5 },
  { note: 'A#4', freq: 466.16, leftPercent: 72.0 },
];

const WARMUP_MESSAGES = [
  'Warming up the studio server & tuning the keys...',
  'Play any piano key below while student reviews load!',
  'Preparing Rockschool & Trinity College London highlights...',
  'Almost ready — connecting to Britto Music Academy...',
];

export default function StudioWarmupLoader() {
  const [msgIndex, setMsgIndex] = useState(0);
  const [activeNote, setActiveNote] = useState(null);
  const audioCtxRef = useRef(null);
  const releaseTimerRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % WARMUP_MESSAGES.length);
    }, 3200);
    return () => {
      clearInterval(timer);
      if (releaseTimerRef.current) clearTimeout(releaseTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const playNote = (note, freq) => {
    setActiveNote(note);
    if (releaseTimerRef.current) clearTimeout(releaseTimerRef.current);
    releaseTimerRef.current = setTimeout(() => setActiveNote(null), 240);

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;
      const masterGain = ctx.createGain();
      const oscMain = ctx.createOscillator();
      const oscHarmonic = ctx.createOscillator();
      const harmonicGain = ctx.createGain();

      oscMain.type = 'triangle';
      oscMain.frequency.setValueAtTime(freq, now);

      oscHarmonic.type = 'sine';
      oscHarmonic.frequency.setValueAtTime(freq * 2, now);
      harmonicGain.gain.setValueAtTime(0.22, now);

      masterGain.gain.setValueAtTime(0.001, now);
      masterGain.gain.exponentialRampToValueAtTime(0.22, now + 0.015);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

      oscMain.connect(masterGain);
      oscHarmonic.connect(harmonicGain);
      harmonicGain.connect(masterGain);
      masterGain.connect(ctx.destination);

      oscMain.start(now);
      oscHarmonic.start(now);
      oscMain.stop(now + 0.7);
      oscHarmonic.stop(now + 0.7);
    } catch {
      // Audio playback is optional if blocked by browser autoplay policy
    }
  };

  return (
    <div className="studio-loader" aria-busy="true" aria-live="polite">
      <div className="studio-loader__header">
        <div className="studio-loader__eq" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="studio-loader__copy">
          <span className="studio-loader__eyebrow">
            <Music size={13} aria-hidden="true" />
            STUDIO WARMING UP
          </span>
          <p className="studio-loader__message">{WARMUP_MESSAGES[msgIndex]}</p>
        </div>
      </div>

      <div className="studio-piano" role="group" aria-label="Interactive mini studio piano">
        <div className="studio-piano__whites">
          {WHITE_KEYS.map((key) => (
            <button
              key={key.note}
              type="button"
              onPointerDown={() => playNote(key.note, key.freq)}
              className={`studio-piano__white ${
                activeNote === key.note ? 'studio-piano__white--active' : ''
              }`}
              aria-label={`Play note ${key.note}`}
            >
              <span>{key.label}</span>
            </button>
          ))}
        </div>

        <div className="studio-piano__blacks">
          {BLACK_KEYS.map((key) => (
            <button
              key={key.note}
              type="button"
              style={{ left: `${key.leftPercent}%` }}
              onPointerDown={(e) => {
                e.stopPropagation();
                playNote(key.note, key.freq);
              }}
              className={`studio-piano__black ${
                activeNote === key.note ? 'studio-piano__black--active' : ''
              }`}
              aria-label={`Play note ${key.note}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
