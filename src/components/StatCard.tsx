interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}

export default function StatCard({ title, value, subtitle, trend, trendValue }: StatCardProps) {
  const trendColor = trend === 'up' ? 'text-emerald-400' : trend === 'down' ? 'text-red-400' : 'text-gray-400';
  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';

  return (
    <div className="bg-gray-800 rounded-xl p-5 border border-gray-700">
      <p className="text-gray-400 text-sm font-medium">{title}</p>
      <p className="text-white text-2xl font-bold mt-1">{value}</p>
      {(subtitle || trendValue) && (
        <div className="flex items-center gap-2 mt-2">
          {trendValue && (
            <span className={`text-xs font-medium ${trendColor}`}>
              {trendIcon} {trendValue}
            </span>
          )}
          {subtitle && <span className="text-gray-500 text-xs">{subtitle}</span>}
        </div>
      )}
    </div>
  );
}
