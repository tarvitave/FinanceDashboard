import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import StatCard from '../components/StatCard';
import {
  netWorthData, monthlyIncome, monthlyExpenses, totalBalance,
  savingsRate, spendingByCategory,
} from '../data/mockData';

const fmt = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

export default function Overview() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-white text-xl font-bold">Overview</h2>
        <p className="text-gray-400 text-sm mt-1">March 2026</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Balance" value={fmt(totalBalance)} trend="up" trendValue="4.2%" subtitle="vs last month" />
        <StatCard title="Monthly Income" value={fmt(monthlyIncome)} trend="up" trendValue="2.1%" subtitle="vs last month" />
        <StatCard title="Monthly Expenses" value={fmt(monthlyExpenses)} trend="down" trendValue="1.3%" subtitle="vs last month" />
        <StatCard title="Savings Rate" value={`${savingsRate}%`} trend="up" trendValue="2.4%" subtitle="of income saved" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Net Worth Chart */}
        <div className="xl:col-span-2 bg-gray-800 rounded-xl p-5 border border-gray-700">
          <h3 className="text-white font-semibold mb-4">Net Worth (12 months)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={netWorthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#f9fafb' }}
                formatter={(v) => [fmt(Number(v)), 'Net Worth']}
              />
              <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Spending Pie Chart */}
        <div className="bg-gray-800 rounded-xl p-5 border border-gray-700">
          <h3 className="text-white font-semibold mb-4">Spending by Category</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={spendingByCategory}
                cx="50%"
                cy="45%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {spendingByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Legend
                iconSize={8}
                iconType="circle"
                formatter={(value) => <span style={{ color: '#9ca3af', fontSize: 11 }}>{value}</span>}
              />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                formatter={(v) => [fmt(Number(v)), '']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
