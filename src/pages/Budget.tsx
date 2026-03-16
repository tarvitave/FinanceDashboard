import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { budgetData } from '../data/mockData';

const fmt = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

export default function Budget() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-white text-xl font-bold">Budget</h2>
        <p className="text-gray-400 text-sm mt-1">March 2026 — Budget vs Actual</p>
      </div>

      {/* Bar Chart */}
      <div className="bg-gray-800 rounded-xl p-5 border border-gray-700">
        <h3 className="text-white font-semibold mb-4">Budget vs Actual by Category</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={budgetData} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="category" tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
              labelStyle={{ color: '#f9fafb' }}
              formatter={(v) => [fmt(Number(v)), '']}
            />
            <Legend formatter={(value) => <span style={{ color: '#9ca3af', fontSize: 12 }}>{value}</span>} />
            <Bar dataKey="budget" name="Budget" fill="#6366f1" radius={[4, 4, 0, 0]} />
            <Bar dataKey="actual" name="Actual" fill="#f59e0b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Progress Bars */}
      <div className="bg-gray-800 rounded-xl p-5 border border-gray-700 space-y-4">
        <h3 className="text-white font-semibold">Category Breakdown</h3>
        {budgetData.map(({ category, budget, actual }) => {
          const pct = Math.min(Math.round((actual / budget) * 100), 100);
          const over = actual > budget;
          return (
            <div key={category}>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-gray-300 text-sm font-medium">{category}</span>
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-gray-400">{fmt(actual)} / {fmt(budget)}</span>
                  <span className={`font-semibold text-xs px-2 py-0.5 rounded-full ${
                    over ? 'bg-red-900/50 text-red-400' : 'bg-emerald-900/50 text-emerald-400'
                  }`}>
                    {over ? `+${fmt(actual - budget)} over` : `${fmt(budget - actual)} left`}
                  </span>
                </div>
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${over ? 'bg-red-500' : 'bg-indigo-500'}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="text-gray-500 text-xs mt-1">{pct}% used</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
