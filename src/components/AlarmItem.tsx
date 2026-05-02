import type { Alarm } from '../types';

type Props = {
  alarm: Alarm;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function AlarmItem({ alarm, onToggle, onDelete }: Props) {
  return (
    <li className={`flex items-center justify-between bg-white rounded-2xl shadow-sm border border-gray-100 px-4 py-3 transition-opacity ${alarm.enabled ? 'opacity-100' : 'opacity-40'}`}>
      <div>
        <p className="text-2xl font-mono font-semibold text-gray-800">{alarm.time}</p>
        <p className="text-sm text-gray-500 mt-0.5">{alarm.label}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(alarm.id)}
          aria-label={alarm.enabled ? 'アラームを無効化' : 'アラームを有効化'}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${alarm.enabled ? 'bg-blue-600' : 'bg-gray-300'}`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${alarm.enabled ? 'translate-x-6' : 'translate-x-1'}`}
          />
        </button>
        <button
          onClick={() => onDelete(alarm.id)}
          aria-label="アラームを削除"
          className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer p-1"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </li>
  );
}
