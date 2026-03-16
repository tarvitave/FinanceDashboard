import { subMonths, format } from 'date-fns';

export const netWorthData = Array.from({ length: 12 }, (_, i) => ({
  month: format(subMonths(new Date(2026, 2, 1), 11 - i), 'MMM yy'),
  value: 42000 + i * 2800 + Math.floor(Math.sin(i) * 1200),
}));

export const monthlyIncome = 8500;
export const monthlyExpenses = 5820;
export const totalBalance = 67400;
export const savingsRate = Math.round(((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100);

export const spendingByCategory = [
  { name: 'Housing', value: 1800, color: '#6366f1' },
  { name: 'Food', value: 920, color: '#f59e0b' },
  { name: 'Transport', value: 480, color: '#10b981' },
  { name: 'Entertainment', value: 340, color: '#ec4899' },
  { name: 'Health', value: 160, color: '#3b82f6' },
  { name: 'Shopping', value: 620, color: '#8b5cf6' },
  { name: 'Other', value: 500, color: '#6b7280' },
];

export interface Transaction {
  id: number;
  date: string;
  description: string;
  category: string;
  amount: number;
}

export const transactions: Transaction[] = [
  { id: 1, date: '2026-03-15', description: 'Salary', category: 'Income', amount: 8500 },
  { id: 2, date: '2026-03-14', description: 'Rent Payment', category: 'Housing', amount: -1800 },
  { id: 3, date: '2026-03-13', description: 'Whole Foods Market', category: 'Food', amount: -134.50 },
  { id: 4, date: '2026-03-12', description: 'Netflix', category: 'Entertainment', amount: -15.99 },
  { id: 5, date: '2026-03-11', description: 'Uber', category: 'Transport', amount: -22.40 },
  { id: 6, date: '2026-03-10', description: 'Gym Membership', category: 'Health', amount: -45.00 },
  { id: 7, date: '2026-03-09', description: 'Amazon', category: 'Shopping', amount: -89.99 },
  { id: 8, date: '2026-03-08', description: 'Restaurant - Sushi Place', category: 'Food', amount: -67.80 },
  { id: 9, date: '2026-03-07', description: 'Gas Station', category: 'Transport', amount: -58.20 },
  { id: 10, date: '2026-03-06', description: 'Spotify', category: 'Entertainment', amount: -9.99 },
  { id: 11, date: '2026-03-05', description: 'Pharmacy', category: 'Health', amount: -32.50 },
  { id: 12, date: '2026-03-04', description: 'Grocery Store', category: 'Food', amount: -112.30 },
  { id: 13, date: '2026-03-03', description: 'Electric Bill', category: 'Housing', amount: -95.00 },
  { id: 14, date: '2026-03-02', description: 'H&M', category: 'Shopping', amount: -145.00 },
  { id: 15, date: '2026-03-01', description: 'Coffee Shop', category: 'Food', amount: -18.50 },
  { id: 16, date: '2026-02-28', description: 'Freelance Payment', category: 'Income', amount: 1200 },
  { id: 17, date: '2026-02-27', description: 'Car Insurance', category: 'Transport', amount: -120.00 },
  { id: 18, date: '2026-02-26', description: 'Movie Tickets', category: 'Entertainment', amount: -28.00 },
  { id: 19, date: '2026-02-25', description: 'Internet Bill', category: 'Housing', amount: -65.00 },
  { id: 20, date: '2026-02-24', description: 'Apple Store', category: 'Shopping', amount: -199.00 },
  { id: 21, date: '2026-02-23', description: 'Doctor Visit', category: 'Health', amount: -80.00 },
  { id: 22, date: '2026-02-22', description: 'Lunch - Work', category: 'Food', amount: -14.20 },
];

export const budgetData = [
  { category: 'Housing', budget: 1900, actual: 1960 },
  { category: 'Food', budget: 1000, actual: 920 },
  { category: 'Transport', budget: 500, actual: 480 },
  { category: 'Entertainment', budget: 300, actual: 340 },
  { category: 'Health', budget: 200, actual: 160 },
  { category: 'Shopping', budget: 500, actual: 620 },
];

export const categories = ['All', 'Income', 'Housing', 'Food', 'Transport', 'Entertainment', 'Health', 'Shopping', 'Other'];
