import { useEffect, useState } from 'react';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function computeRemaining(targetDateString: string): CountdownState {
  const target = new Date(targetDateString).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isComplete: false };
}

export function useCountdown(targetDateString: string): CountdownState {
  const [state, setState] = useState<CountdownState>(() => computeRemaining(targetDateString));

  useEffect(() => {
    setState(computeRemaining(targetDateString));
    const timer = window.setInterval(() => {
      setState(computeRemaining(targetDateString));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetDateString]);

  return state;
}
