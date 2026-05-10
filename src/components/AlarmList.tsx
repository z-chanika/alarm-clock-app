import type { Alarm } from '../types';
import { AlarmItem } from './AlarmItem';

type Props = {
  alarms: Alarm[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function AlarmList({ alarms, onToggle, onDelete }: Props) {
  const sorted = [...alarms].sort((a, b) => a.time.localeCompare(b.time));

  if (sorted.length === 0) {
    return (
      <div className="text-center py-16">
        <div
          className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 text-4xl"
          style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}
        >
          ⏰
        </div>
        <p className="text-white/30 text-sm">アラームがありません</p>
        <p className="text-white/20 text-xs mt-1">上のフォームから追加してください</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {sorted.map(alarm => (
        <AlarmItem key={alarm.id} alarm={alarm} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}
