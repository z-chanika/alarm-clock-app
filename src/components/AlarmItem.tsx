import type { Alarm } from '../types';

type Props = {
  alarm: Alarm;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function AlarmItem({ alarm, onToggle, onDelete }: Props) {
  const [h, m] = alarm.time.split(':');

  return (
    <li
      className="group flex items-center justify-between rounded-2xl border transition-all duration-300"
      style={
        alarm.enabled
          ? {
              background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.08) 100%)',
              borderColor: 'rgba(99,102,241,0.35)',
              boxShadow: '0 4px 20px rgba(99,102,241,0.15), inset 0 1px 0 rgba(255,255,255,0.08)',
              padding: '16px 20px',
            }
          : {
              background: 'rgba(255,255,255,0.03)',
              borderColor: 'rgba(255,255,255,0.08)',
              boxShadow: 'none',
              padding: '16px 20px',
            }
      }
    >
      {/* 左側: 時刻とラベル */}
      <div className={`transition-opacity duration-300 ${alarm.enabled ? 'opacity-100' : 'opacity-35'}`}>
        <div className="flex items-end gap-1.5 leading-none">
          <span
            className="text-4xl font-black font-mono tracking-tight"
            style={
              alarm.enabled
                ? {
                    background: 'linear-gradient(135deg, #e0e7ff, #a5b4fc)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }
                : { color: 'rgba(255,255,255,0.5)' }
            }
          >
            {h}:{m}
          </span>
        </div>
        <p className={`text-sm mt-1 ${alarm.enabled ? 'text-indigo-300/70' : 'text-white/30'}`}>
          {alarm.label}
        </p>
      </div>

      {/* 右側: トグルと削除 */}
      <div className="flex items-center gap-3">
        {/* トグルスイッチ */}
        <button
          onClick={() => onToggle(alarm.id)}
          aria-label={alarm.enabled ? 'アラームを無効化' : 'アラームを有効化'}
          className="relative inline-flex h-7 w-13 items-center rounded-full transition-all duration-300 cursor-pointer focus:outline-none"
          style={{
            width: '52px',
            background: alarm.enabled
              ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
              : 'rgba(255,255,255,0.15)',
            boxShadow: alarm.enabled ? '0 0 12px rgba(99,102,241,0.5)' : 'none',
          }}
        >
          <span
            className="inline-block h-5 w-5 rounded-full bg-white shadow-lg transition-all duration-300"
            style={{
              transform: alarm.enabled ? 'translateX(28px)' : 'translateX(4px)',
              boxShadow: alarm.enabled
                ? '0 2px 8px rgba(0,0,0,0.3)'
                : '0 1px 4px rgba(0,0,0,0.2)',
            }}
          />
        </button>

        {/* 削除ボタン */}
        <button
          onClick={() => onDelete(alarm.id)}
          aria-label="アラームを削除"
          className="opacity-0 group-hover:opacity-100 transition-all duration-200 p-1.5 rounded-lg hover:bg-red-500/20 text-white/30 hover:text-red-400 cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </li>
  );
}
