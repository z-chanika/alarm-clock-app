type Props = {
  now: Date;
};

const DAYS = ['日', '月', '火', '水', '木', '金', '土'];

export function ClockDisplay({ now }: Props) {
  const time = now.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const date = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日（${DAYS[now.getDay()]}）`;

  return (
    <div className="text-center py-10">
      <p className="text-sm text-gray-500 mb-1">{date}</p>
      <p className="text-7xl font-mono font-semibold text-gray-800 tracking-tight">{time}</p>
    </div>
  );
}
