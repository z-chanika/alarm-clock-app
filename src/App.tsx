import { useClock } from './hooks/useClock';
import { useAlarms } from './hooks/useAlarms';
import { useAlarmTrigger } from './hooks/useAlarmTrigger';
import { ClockDisplay } from './components/ClockDisplay';
import { AlarmForm } from './components/AlarmForm';
import { AlarmList } from './components/AlarmList';
import './index.css';

export default function App() {
  const { now } = useClock();
  const { alarms, addAlarm, deleteAlarm, toggleAlarm } = useAlarms();
  useAlarmTrigger(alarms, now);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto px-4 pb-12">
        <ClockDisplay now={now} />
        <h1 className="text-lg font-semibold text-gray-700 mb-4">アラーム</h1>
        <AlarmForm onSubmit={addAlarm} />
        <AlarmList alarms={alarms} onToggle={toggleAlarm} onDelete={deleteAlarm} />
      </div>
    </div>
  );
}
