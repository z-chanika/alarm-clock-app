import { useState } from 'react';

type Props = {
  onSubmit: (time: string, label: string) => void;
};

export function AlarmForm({ onSubmit }: Props) {
  const [time, setTime] = useState('');
  const [label, setLabel] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!time) return;
    onSubmit(time, label || 'アラーム');
    setTime('');
    setLabel('');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5"
      style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.08)' }}
    >
      <p className="text-xs font-semibold text-indigo-300/70 uppercase tracking-widest mb-4">
        新しいアラームを追加
      </p>
      <div className="flex gap-2.5">
        <input
          type="time"
          value={time}
          onChange={e => setTime(e.target.value)}
          required
          className="bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400/60 focus:border-indigo-400/60 focus:bg-white/15 transition-all cursor-pointer"
          style={{ colorScheme: 'dark' }}
        />
        <input
          type="text"
          value={label}
          onChange={e => setLabel(e.target.value)}
          placeholder="ラベル（任意）"
          maxLength={30}
          className="flex-1 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-400/60 focus:border-indigo-400/60 focus:bg-white/15 transition-all"
        />
        <button
          type="submit"
          disabled={!time}
          className="font-semibold text-sm px-5 py-2.5 rounded-xl transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
          style={
            time
              ? {
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  boxShadow: '0 4px 15px rgba(99,102,241,0.4)',
                  color: 'white',
                }
              : { background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.4)' }
          }
        >
          ＋ 追加
        </button>
      </div>
    </form>
  );
}
