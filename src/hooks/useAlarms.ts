import { useState, useEffect } from 'react';
import type { Alarm } from '../types';

const STORAGE_KEY = 'alarm-clock-alarms';

function loadAlarms(): Alarm[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useAlarms() {
  const [alarms, setAlarms] = useState<Alarm[]>(loadAlarms);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(alarms));
  }, [alarms]);

  function addAlarm(time: string, label: string) {
    const alarm: Alarm = {
      id: crypto.randomUUID(),
      time,
      label: label.trim(),
      enabled: true,
      createdAt: new Date().toISOString(),
    };
    setAlarms(prev => [...prev, alarm]);
  }

  function deleteAlarm(id: string) {
    setAlarms(prev => prev.filter(a => a.id !== id));
  }

  function toggleAlarm(id: string) {
    setAlarms(prev =>
      prev.map(a => (a.id === id ? { ...a, enabled: !a.enabled } : a))
    );
  }

  return { alarms, addAlarm, deleteAlarm, toggleAlarm };
}
