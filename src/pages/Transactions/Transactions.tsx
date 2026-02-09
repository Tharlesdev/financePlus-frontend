import { useEffect, useState } from 'react';
import type { Transaction, Category } from '../../types';
import { fetchTransactions, fetchCategories } from '../../services/api';
import { NewTransactionModal } from './NewTransactionModal';
import { AlertCircle } from 'lucide-react';

export function Transactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      setError(null);
      
      // Load transactions (critical)
      const transactionsData = await fetchTransactions();
      
      // Load categories (optional)
      let categoriesData: Category[] = [];
      try {
        categoriesData = await fetchCategories();
      } catch (catErr) {
        console.warn('Failed to load categories:', catErr);
      }
      
      setTransactions(transactionsData);
      setCategories(categoriesData);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } }, message?: string };
      const errorMessage = error.response?.data?.message || error.message || 'Falha ao carregar dados';
      setError(`${errorMessage}.`);
      console.error('Erro ao carregar transações:', err);
    } finally {
      setLoading(false);
    }
  }

  function getCategoryName(categoryId?: string) {
    if (!categoryId) return 'Sem categoria';
    const category = categories.find(c => c.id === categoryId);
    return category ? category.name : 'Sem categoria';
  }

  function handleTransactionSuccess(newTransaction: Transaction) {
    setTransactions(prev => [newTransaction, ...prev]);
    setIsModalOpen(false);
  }

  if (loading && transactions.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-500/10 text-red-400 p-6 rounded-xl border border-red-500/20 flex items-center gap-4">
          <AlertCircle className="w-6 h-6 shrink-0" />
          <div>
            <h3 className="font-bold text-lg mb-1">Erro ao carregar dados</h3>
            <p>{error}</p>
            <button 
              onClick={loadData}
              className="mt-4 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-sm font-medium transition-colors"
            >
              Tentar novamente
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white tracking-tight">Transações</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-green-600 text-white px-4 py-2.5 rounded-xl hover:bg-green-500 transition-all shadow-lg shadow-green-900/20 cursor-pointer font-medium"
        >
          + Nova Transação
        </button>
      </div>

      <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 border-b border-white/10 text-gray-400 text-sm">
                <th className="px-6 py-4 font-medium">Descrição</th>
                <th className="px-6 py-4 font-medium">Categoria</th>
                <th className="px-6 py-4 font-medium">Data</th>
                <th className="px-6 py-4 font-medium text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-white/5">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-400">
                    Nenhuma transação encontrada.
                  </td>
                </tr>
              ) : (
                transactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4 text-gray-200 font-medium group-hover:text-white transition-colors">{transaction.description}</td>
                    <td className="px-6 py-4 text-gray-400">
                      <span className="inline-block bg-white/10 px-2.5 py-1 rounded-lg text-xs border border-white/5">
                        {transaction.category || getCategoryName(transaction.category_id)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {new Date(transaction.created_at).toLocaleDateString('pt-BR')}
                    </td>
                    <td className={`px-6 py-4 font-medium text-right ${
                      transaction.type === 'income' ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {transaction.type === 'income' ? '+' : ''} 
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(transaction.amount)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <NewTransactionModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSuccess={handleTransactionSuccess}
        />
      )}
    </div>
  );
}
