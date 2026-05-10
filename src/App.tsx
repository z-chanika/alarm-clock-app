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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
      {/* 背景装飾 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-lg mx-auto px-4 pb-16">
        <ClockDisplay now={now} />

        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">⏰</span>
            <h1 className="text-xl font-bold text-white/90 tracking-wide">アラーム</h1>
            {alarms.length > 0 && (
              <span className="ml-auto text-xs font-medium bg-indigo-500/30 text-indigo-300 border border-indigo-400/30 px-2.5 py-0.5 rounded-full">
                {alarms.filter(a => a.enabled).length} / {alarms.length} 有効
              </span>
            )}
          </div>
          <AlarmForm onSubmit={addAlarm} />
          <AlarmList alarms={alarms} onToggle={toggleAlarm} onDelete={deleteAlarm} />
        </div>
      </div>
    </div>
  );
}
