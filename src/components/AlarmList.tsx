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
      <div className="text-center py-12 text-gray-400">
        <p className="text-4xl mb-3">⏰</p>
        <p className="text-sm">アラームがありません</p>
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
