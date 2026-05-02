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
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">新しいアラーム</p>
      <div className="flex gap-2">
        <input
          type="time"
          value={time}
          onChange={e => setTime(e.target.value)}
          required
          className="border border-gray-200 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <input
          type="text"
          value={label}
          onChange={e => setLabel(e.target.value)}
          placeholder="ラベル（任意）"
          maxLength={30}
          className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          type="submit"
          disabled={!time}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          追加
        </button>
      </div>
    </form>
  );
}
