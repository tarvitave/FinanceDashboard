import { useState } from 'react';
import { format } from 'date-fns';
import { transactions, categories } from '../data/mockData';

const fmt = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Math.abs(n));

export default function Transactions() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = transactions.filter((t) => {
    const matchSearch = t.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || t.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="p-6 space-y-5">
      <div>
        <h2 className="text-white text-xl font-bold">Transactions</h2>
        <p className="text-gray-400 text-sm mt-1">{filtered.length} transactions</p>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <input
          type="text"
          placeholder="Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg px-3 py-2 w-64 placeholder-gray-500 focus:outline-none focus:border-indigo-500"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left text-gray-400 font-medium px-5 py-3">Date</th>
              <th className="text-left text-gray-400 font-medium px-5 py-3">Description</th>
              <th className="text-left text-gray-400 font-medium px-5 py-3">Category</th>
              <th className="text-right text-gray-400 font-medium px-5 py-3">Amount</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t, i) => (
              <tr
                key={t.id}
                className={`border-b border-gray-700 last:border-0 hover:bg-gray-750 transition-colors ${
                  i % 2 === 0 ? '' : 'bg-gray-800/50'
                }`}
              >
                <td className="px-5 py-3 text-gray-400">
                  {format(new Date(t.date), 'MMM d, yyyy')}
                </td>
                <td className="px-5 py-3 text-white font-medium">{t.description}</td>
                <td className="px-5 py-3">
                  <span className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded-full">
                    {t.category}
                  </span>
                </td>
                <td className={`px-5 py-3 text-right font-semibold ${t.amount >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {t.amount >= 0 ? '+' : '-'}{fmt(t.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center text-gray-500 py-10">No transactions found.</div>
        )}
      </div>
    </div>
  );
}
