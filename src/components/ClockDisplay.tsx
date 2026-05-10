type Props = {
  now: Date;
};

const DAYS = ['日', '月', '火', '水', '木', '金', '土'];

export function ClockDisplay({ now }: Props) {
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const date = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
  const day = DAYS[now.getDay()];

  return (
    <div className="relative text-center py-14 select-none">
      {/* 日付 */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <span className="text-sm font-medium text-indigo-300/80 tracking-widest uppercase">
          {date}
        </span>
        <span className="text-xs font-bold bg-indigo-500/30 text-indigo-300 border border-indigo-400/30 px-2 py-0.5 rounded-full">
          {day}
        </span>
      </div>

      {/* メイン時刻 */}
      <div className="flex items-end justify-center gap-1">
        <span
          className="text-8xl font-black font-mono tracking-tight leading-none"
          style={{
            background: 'linear-gradient(135deg, #e0e7ff 0%, #a5b4fc 50%, #818cf8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: 'none',
            filter: 'drop-shadow(0 0 30px rgba(129,140,248,0.4))',
          }}
        >
          {hours}:{minutes}
        </span>
        <span
          className="text-4xl font-bold font-mono pb-2 text-indigo-400/70 tabular-nums w-14 text-left"
        >
          {seconds}
        </span>
      </div>

      {/* プログレスバー（秒を視覚化） */}
      <div className="mt-6 mx-auto max-w-xs">
        <div className="h-0.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-linear"
            style={{
              width: `${(now.getSeconds() / 59) * 100}%`,
              background: 'linear-gradient(90deg, #6366f1, #a78bfa)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
