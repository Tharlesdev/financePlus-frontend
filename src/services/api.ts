import type { Transaction, Category, TransactionType } from '../types';

// Mock Data
const MOCK_USER = {
  user_id: '1',
  name: 'Usuário Teste',
  email: 'teste@exemplo.com'
};

const TODAY = new Date();
const ONE_DAY = 86400000;
const ONE_MONTH = ONE_DAY * 30;

// Initialize mock data from localStorage or default
const getStoredData = <T>(key: string, defaultData: T): T => {
  const stored = localStorage.getItem(key);
  if (stored) {
    return JSON.parse(stored);
  }
  return defaultData;
};

const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Alimentação', user_id: '1', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: '2', name: 'Transporte', user_id: '1', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: '3', name: 'Lazer', user_id: '1', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: '4', name: 'Salário', user_id: '1', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: '5', name: 'Contas', user_id: '1', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: '6', name: 'Saúde', user_id: '1', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: '7', name: 'Educação', user_id: '1', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
];

const DEFAULT_TRANSACTIONS: Transaction[] = [
  // Mês Atual
  { 
    id: '1', 
    description: 'Salário Mensal', 
    amount: 5000, 
    type: 'income', 
    category_id: '4', 
    user_id: '1', 
    created_at: TODAY.toISOString(), 
    updated_at: TODAY.toISOString() 
  },
  { 
    id: '2', 
    description: 'Supermercado Semanal', 
    amount: -850.50, 
    type: 'expense', 
    category_id: '1', 
    user_id: '1', 
    created_at: new Date(Date.now() - ONE_DAY).toISOString(), 
    updated_at: TODAY.toISOString() 
  },
  { 
    id: '3', 
    description: 'Uber para Trabalho', 
    amount: -24.90, 
    type: 'expense', 
    category_id: '2', 
    user_id: '1', 
    created_at: new Date(Date.now() - ONE_DAY * 2).toISOString(), 
    updated_at: TODAY.toISOString() 
  },
  { 
    id: '4', 
    description: 'Conta de Luz', 
    amount: -250.00, 
    type: 'expense', 
    category_id: '5', 
    user_id: '1', 
    created_at: new Date(Date.now() - ONE_DAY * 5).toISOString(), 
    updated_at: TODAY.toISOString() 
  },
  { 
    id: '5', 
    description: 'Farmácia', 
    amount: -120.00, 
    type: 'expense', 
    category_id: '6', 
    user_id: '1', 
    created_at: new Date(Date.now() - ONE_DAY * 3).toISOString(), 
    updated_at: TODAY.toISOString() 
  },

  // Mês Passado
  { 
    id: '6', 
    description: 'Salário Mensal', 
    amount: 5000, 
    type: 'income', 
    category_id: '4', 
    user_id: '1', 
    created_at: new Date(Date.now() - ONE_MONTH).toISOString(), 
    updated_at: new Date(Date.now() - ONE_MONTH).toISOString() 
  },
  { 
    id: '7', 
    description: 'Aluguel', 
    amount: -1800.00, 
    type: 'expense', 
    category_id: '5', 
    user_id: '1', 
    created_at: new Date(Date.now() - ONE_MONTH - ONE_DAY).toISOString(), 
    updated_at: new Date(Date.now() - ONE_MONTH - ONE_DAY).toISOString() 
  },
  { 
    id: '8', 
    description: 'Supermercado Mensal', 
    amount: -1200.00, 
    type: 'expense', 
    category_id: '1', 
    user_id: '1', 
    created_at: new Date(Date.now() - ONE_MONTH - ONE_DAY * 2).toISOString(), 
    updated_at: new Date(Date.now() - ONE_MONTH - ONE_DAY * 2).toISOString() 
  },
  { 
    id: '9', 
    description: 'Jantar Fora', 
    amount: -180.00, 
    type: 'expense', 
    category_id: '3', 
    user_id: '1', 
    created_at: new Date(Date.now() - ONE_MONTH - ONE_DAY * 5).toISOString(), 
    updated_at: new Date(Date.now() - ONE_MONTH - ONE_DAY * 5).toISOString() 
  },

  // Dois Meses Atrás
  { 
    id: '10', 
    description: 'Salário Mensal', 
    amount: 5000, 
    type: 'income', 
    category_id: '4', 
    user_id: '1', 
    created_at: new Date(Date.now() - ONE_MONTH * 2).toISOString(), 
    updated_at: new Date(Date.now() - ONE_MONTH * 2).toISOString() 
  },
  { 
    id: '11', 
    description: 'Curso Online', 
    amount: -450.00, 
    type: 'expense', 
    category_id: '7', 
    user_id: '1', 
    created_at: new Date(Date.now() - ONE_MONTH * 2 - ONE_DAY * 3).toISOString(), 
    updated_at: new Date(Date.now() - ONE_MONTH * 2 - ONE_DAY * 3).toISOString() 
  },
  { 
    id: '12', 
    description: 'Manutenção Carro', 
    amount: -800.00, 
    type: 'expense', 
    category_id: '2', 
    user_id: '1', 
    created_at: new Date(Date.now() - ONE_MONTH * 2 - ONE_DAY * 10).toISOString(), 
    updated_at: new Date(Date.now() - ONE_MONTH * 2 - ONE_DAY * 10).toISOString() 
  }
];

const mockCategories: Category[] = getStoredData('mock_categories', DEFAULT_CATEGORIES);
const mockTransactions: Transaction[] = getStoredData('mock_transactions', DEFAULT_TRANSACTIONS);

const saveMockData = () => {
  localStorage.setItem('mock_categories', JSON.stringify(mockCategories));
  localStorage.setItem('mock_transactions', JSON.stringify(mockTransactions));
};

// Helper para simular delay de rede
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Auth
export const auth = {
  login: async (email: string, password: string) => {
    await delay(500);
    if (email && password) {
      localStorage.setItem('token', 'mock-token-123');
      return { access_token: 'mock-token-123', user: MOCK_USER };
    }
    throw new Error('Credenciais inválidas');
  },
  register: async (name: string, email: string) => {
    await delay(500);
    return { access_token: 'mock-token-123', user: { ...MOCK_USER, name, email } };
  },
  me: async () => {
    await delay(300);
    return MOCK_USER;
  }
};

// Transactions
export interface CreateTransactionDTO {
  description: string;
  amount: number;
  category_id: string;
  type: TransactionType;
  created_at: string;
}

export async function fetchTransactions(): Promise<Transaction[]> {
  await delay(500);
  return [...mockTransactions];
}

export async function createTransaction(dto: CreateTransactionDTO): Promise<Transaction> {
  await delay(500);
  const newTransaction: Transaction = {
    id: Math.random().toString(36).substr(2, 9),
    ...dto,
    user_id: '1',
    updated_at: new Date().toISOString()
  };
  mockTransactions.unshift(newTransaction);
  saveMockData();
  return newTransaction;
}

// Categories
export async function fetchCategories(): Promise<Category[]> {
  await delay(300);
  return [...mockCategories];
}

export async function createCategory(name: string): Promise<Category> {
  await delay(300);
  const newCategory: Category = {
    id: Math.random().toString(36).substr(2, 9),
    name,
    user_id: '1',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  mockCategories.push(newCategory);
  saveMockData();
  return newCategory;
}

// Export default object for compatibility if needed, though named exports are preferred
export default {
  auth,
  fetchTransactions,
  createTransaction,
  fetchCategories,
  createCategory
};
