import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

/**
 * Generates a calm, whisper-soft ambient wedding theme (gentle warm drone +
 * sparse low-passed harp/chime notes in a serene pentatonic scale) using Web Audio API.
 * Playback starts only after explicit user interaction (opening the invitation or toggling sound).
 */
const AMBIENT_NOTES_HZ = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33]; // D major pentatonic

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying, onToggle }) => {
  const { t } = useLanguage();
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const droneOscsRef = useRef<OscillatorNode[]>([]);
  const chimeTimerRef = useRef<number | null>(null);
  const isPlayingRef = useRef<boolean>(isPlaying);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const stopChimeLoop = () => {
    if (chimeTimerRef.current !== null) {
      window.clearTimeout(chimeTimerRef.current);
      chimeTimerRef.current = null;
    }
  };

  const scheduleNextChime = () => {
    stopChimeLoop();
    const delayMs = 3400 + Math.random() * 2400;
    chimeTimerRef.current = window.setTimeout(() => {
      if (!isPlayingRef.current) return;
      const ctx = ctxRef.current;
      const master = masterGainRef.current;
      if (ctx && master && ctx.state === 'running') {
        const freq = AMBIENT_NOTES_HZ[Math.floor(Math.random() * AMBIENT_NOTES_HZ.length)];
        const now = ctx.currentTime;

        const osc = ctx.createOscillator();
        const noteFilter = ctx.createBiquadFilter();
        const noteGain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        noteFilter.type = 'lowpass';
        noteFilter.frequency.setValueAtTime(1200, now);

        // Very soft swell and long peaceful decay
        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.linearRampToValueAtTime(0.28, now + 0.35);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);

        osc.connect(noteFilter);
        noteFilter.connect(noteGain);
        noteGain.connect(master);

        osc.start(now);
        osc.stop(now + 4.4);
      }
      scheduleNextChime();
    }, delayMs);
  };

  const ensureAudioGraph = () => {
    if (ctxRef.current) return ctxRef.current;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = 'lowpass';
    warmthFilter.frequency.setValueAtTime(680, ctx.currentTime);
    warmthFilter.Q.setValueAtTime(0.6, ctx.currentTime);

    masterGain.connect(warmthFilter);
    warmthFilter.connect(ctx.destination);

    // Ultra-soft warm tanpura-like drone (D3, A3)
    const droneSpecs: Array<{ freq: number; gain: number; type: OscillatorType }> = [
      { freq: 146.83, gain: 0.22, type: 'sine' },
      { freq: 220.0, gain: 0.12, type: 'triangle' },
      { freq: 293.66, gain: 0.08, type: 'sine' },
    ];

    const oscs: OscillatorNode[] = [];
    droneSpecs.forEach(({ freq, gain, type }) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      oscGain.gain.setValueAtTime(gain, ctx.currentTime);
      osc.connect(oscGain);
      oscGain.connect(masterGain);
      osc.start();
      oscs.push(osc);
    });

    ctxRef.current = ctx;
    masterGainRef.current = masterGain;
    droneOscsRef.current = oscs;
    return ctx;
  };

  useEffect(() => {
    if (isPlaying) {
      const ctx = ensureAudioGraph();
      const master = masterGainRef.current;
      if (!ctx || !master) return;

      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {
          // Autoplay may wait until a direct user tap
        });
      }

      // Whisper-quiet peaceful level (~0.09)
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.09, ctx.currentTime, 0.9);
      scheduleNextChime();
    } else {
      stopChimeLoop();
      const ctx = ctxRef.current;
      const master = masterGainRef.current;
      if (ctx && master) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.35);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      stopChimeLoop();
      droneOscsRef.current.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore
        }
      });
      droneOscsRef.current = [];
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? t.music.pauseLabel : t.music.playLabel}
      title={isPlaying ? t.music.pauseLabel : t.music.playLabel}
      className="fixed right-4 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#C5A15A]/70 bg-[#3D0E18]/92 px-3.5 py-2.5 text-xs font-medium tracking-wider text-[#FFF9EF] shadow-lg backdrop-blur-md transition-all duration-200 hover:border-[#E2C686] hover:bg-[#641D2B] sm:right-6 sm:bottom-6"
      style={{ fontFamily: 'var(--font-poppins)' }}
    >
      {isPlaying ? (
        <Volume2 className="h-4 w-4 text-[#E2C686]" aria-hidden="true" />
      ) : (
        <VolumeX className="h-4 w-4 text-[#C5A15A]" aria-hidden="true" />
      )}
      <span className="hidden whitespace-nowrap sm:inline">
        {isPlaying ? t.music.musicOn : t.music.musicOff}
      </span>
    </button>
  );
};
