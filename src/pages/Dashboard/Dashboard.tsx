import { useEffect, useState } from 'react';
import type { Transaction, Category } from '../../types';
import { fetchTransactions, fetchCategories } from '../../services/api';
import { AlertCircle, TrendingUp, TrendingDown, DollarSign, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      setError(null);
      
      // Load transactions (critical)
      const transactionsData = await fetchTransactions();
      
      // Load categories (optional - silently fail if backend has issues)
      let categoriesData: Category[] = [];
      try {
        categoriesData = await fetchCategories();
      } catch (catErr) {
        console.warn('Failed to load categories:', catErr);
      }

      // Ensure amount is number
      const transactionsFormatted = transactionsData.map(t => ({
        ...t,
        amount: Number(t.amount)
      }));
      
      setTransactions(transactionsFormatted);
      setCategories(categoriesData);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } }, message?: string };
      const errorMessage = error.response?.data?.message || error.message || 'Falha ao carregar dados do dashboard';
      setError(`${errorMessage}.`);
      console.error('Failed to load dashboard data', err);
    } finally {
      setLoading(false);
    }
  }

  function getCategoryName(categoryId?: string) {
    if (!categoryId) return 'Sem categoria';
    const category = categories.find(c => c.id === categoryId);
    return category ? category.name : 'Sem categoria';
  }

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => acc + Math.abs(curr.amount), 0);

  const balance = totalIncome - totalExpense;

  // Process data for Chart and Insights
  const monthlyExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => {
      const date = new Date(curr.created_at);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthName = date.toLocaleString('pt-BR', { month: 'short' });
      
      if (!acc[monthKey]) {
        acc[monthKey] = {
          name: monthName.charAt(0).toUpperCase() + monthName.slice(1),
          fullDate: monthKey,
          value: 0
        };
      }
      acc[monthKey].value += Math.abs(Number(curr.amount));
      return acc;
    }, {} as Record<string, { name: string, fullDate: string, value: number }>);

  const chartData = Object.values(monthlyExpenses)
    .sort((a, b) => a.fullDate.localeCompare(b.fullDate));

  // Generate Insights
  const calculateInsights = () => {
    if (chartData.length === 0) return null;

    const values = chartData.map(d => d.value);
    const total = values.reduce((a, b) => a + b, 0);
    const average = total / values.length;
    const max = Math.max(...values);
    const maxMonth = chartData.find(d => d.value === max)?.name;

    // Compare last two months
    let trend = 0;
    if (chartData.length >= 2) {
      const lastMonth = chartData[chartData.length - 1].value;
      const prevMonth = chartData[chartData.length - 2].value;
      if (prevMonth > 0) {
        trend = ((lastMonth - prevMonth) / prevMonth) * 100;
      }
    }

    return {
      average,
      max,
      maxMonth,
      trend,
      total
    };
  };

  const insights = calculateInsights();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#14121E]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 text-red-600 p-6 rounded-xl border border-red-100 flex items-center gap-4">
          <AlertCircle className="w-6 h-6 shrink-0" />
          <div>
            <h3 className="font-bold text-lg mb-1">Erro ao carregar dashboard</h3>
            <p>{error}</p>
            <button 
              onClick={loadData}
              className="mt-4 px-4 py-2 bg-white/50 hover:bg-white/80 rounded-lg text-sm font-medium transition-colors border border-red-200"
            >
              Tentar novamente
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard</h2>
        <p className="text-gray-500 mt-1">Visão geral das suas finanças</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start">
            <div>
                <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Receitas</h3>
                <p className="text-3xl font-bold text-emerald-600 mt-2">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalIncome)}
                </p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-xl">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start">
            <div>
                <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Despesas</h3>
                <p className="text-3xl font-bold text-red-600 mt-2">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalExpense)}
                </p>
            </div>
            <div className="p-3 bg-red-50 rounded-xl">
                <TrendingDown className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start">
            <div>
                <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Saldo Total</h3>
                <p className={`text-3xl font-bold mt-2 ${balance >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(balance)}
                </p>
            </div>
            <div className={`p-3 rounded-xl ${balance >= 0 ? 'bg-blue-50' : 'bg-red-50'}`}>
                <DollarSign className={`w-6 h-6 ${balance >= 0 ? 'text-blue-600' : 'text-red-600'}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Chart and Insights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white border border-gray-100 p-6 rounded-2xl shadow-sm">
          <h3 className="font-bold text-gray-900 mb-6">Gastos Mensais</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#9ca3af', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#9ca3af', fontSize: 12 }}
                  tickFormatter={(value) => `R$${value}`}
                />
                <Tooltip 
                  cursor={{ fill: '#f9fafb' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [
                    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value),
                    'Gasto'
                  ]}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={50}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill="#ef4444" fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Insights */}
        <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm">
          <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span className="p-1.5 bg-purple-100 rounded-lg">
              <TrendingUp className="w-4 h-4 text-purple-600" />
            </span>
            Insights Financeiros
          </h3>
          
          {insights ? (
            <div className="space-y-6">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Média de Gastos Mensais</p>
                <p className="text-xl font-bold text-gray-900">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(insights.average)}
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Mês com Maior Gasto</p>
                <div className="flex items-end justify-between">
                  <p className="text-xl font-bold text-gray-900">{insights.maxMonth}</p>
                  <p className="text-sm font-medium text-red-500">
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(insights.max)}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Tendência (vs mês anterior)</p>
                <div className="flex items-center gap-2">
                  {insights.trend > 0 ? (
                    <TrendingUp className="w-5 h-5 text-red-500" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-emerald-500" />
                  )}
                  <p className={`text-xl font-bold ${insights.trend > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                    {Math.abs(insights.trend).toFixed(1)}%
                  </p>
                  <span className="text-xs text-gray-400">
                    {insights.trend > 0 ? 'Aumento nos gastos' : 'Redução nos gastos'}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-48 text-gray-400 text-center">
              <Calendar className="w-8 h-8 mb-2 opacity-50" />
              <p className="text-sm">Insira transações para ver seus insights</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">

        <div className="p-6 border-b border-gray-100">
          <h3 className="font-bold text-gray-900">Últimas Transações</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm">
                <th className="px-6 py-4 font-bold">Descrição</th>
                <th className="px-6 py-4 font-bold">Categoria</th>
                <th className="px-6 py-4 font-bold">Data</th>
                <th className="px-6 py-4 font-bold text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {transactions.slice(0, 5).map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-gray-900 font-medium">{transaction.description}</td>
                  <td className="px-6 py-4 text-gray-500">
                    <span className="inline-block bg-gray-100 px-2.5 py-1 rounded-lg text-xs font-medium text-gray-600">
                      {transaction.category || getCategoryName(transaction.category_id)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {new Date(transaction.created_at).toLocaleDateString('pt-BR')}
                  </td>
                  <td className={`px-6 py-4 font-medium text-right ${
                    transaction.type === 'income' ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'income' ? '+' : ''} 
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(transaction.amount)}
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-400">
                    Nenhuma transação recente encontrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
