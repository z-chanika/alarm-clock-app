import { useEffect, useRef } from 'react';
import type { Alarm } from '../types';

function playBeep() {
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'sine';
  osc.frequency.value = 880;
  gain.gain.setValueAtTime(0.3, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 1.5);
}

export function useAlarmTrigger(alarms: Alarm[], now: Date) {
  const firedIds = useRef<Set<string>>(new Set());
  const lastMinute = useRef<string>('');

  useEffect(() => {
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const seconds = now.getSeconds();

    if (seconds === 0 && lastMinute.current !== hhmm) {
      firedIds.current.clear();
      lastMinute.current = hhmm;
    }

    for (const alarm of alarms) {
      if (alarm.enabled && alarm.time === hhmm && !firedIds.current.has(alarm.id)) {
        firedIds.current.add(alarm.id);
        playBeep();
      }
    }
  }, [alarms, now]);
}
