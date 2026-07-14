import { useMemo, useState } from 'react';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import Filters from './components/Filters';
import TransactionList from './components/TransactionList';
import TransactionForm from './components/TransactionForm';
import CategoryChart from './components/CategoryChart';
import { loadTransactions, saveTransactions } from './utils/storage';
import { monthKey, monthLabel } from './utils/format';
import './App.css';

export default function App() {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  function persist(next) {
    setTransactions(next);
    saveTransactions(next);
  }

  function handleSave(tx) {
    const exists = transactions.some((t) => t.id === tx.id);
    const next = exists
      ? transactions.map((t) => (t.id === tx.id ? tx : t))
      : [tx, ...transactions];
    persist(next);
    setFormOpen(false);
    setEditingTx(null);
  }

  function handleDelete(id) {
    persist(transactions.filter((t) => t.id !== id));
  }

  function openEdit(tx) {
    setEditingTx(tx);
    setFormOpen(true);
  }

  function openNew() {
    setEditingTx(null);
    setFormOpen(true);
  }

  const { balance, income, expense } = useMemo(() => {
    let income = 0, expense = 0;
    for (const t of transactions) {
      if (t.type === 'income') income += t.amount;
      else expense += t.amount;
    }
    return { balance: income - expense, income, expense };
  }, [transactions]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions
      .filter((t) => typeFilter === 'all' || t.type === typeFilter)
      .filter((t) => categoryFilter === 'all' || t.category === categoryFilter)
      .filter((t) => !q || t.description.toLowerCase().includes(q))
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [transactions, typeFilter, categoryFilter, search]);

  const currentMonthKey = useMemo(() => {
    const keys = transactions.map((t) => monthKey(t.date));
    return keys.sort().at(-1) || monthKey(new Date().toISOString().slice(0, 10));
  }, [transactions]);

  const expenseByCategory = useMemo(() => {
    const map = {};
    for (const t of transactions) {
      if (t.type !== 'expense') continue;
      if (monthKey(t.date) !== currentMonthKey) continue;
      map[t.category] = (map[t.category] || 0) + t.amount;
    }
    return map;
  }, [transactions, currentMonthKey]);

  return (
    <div className="app-shell">
      <Header onNewEntry={openNew} />

      <SummaryCards balance={balance} income={income} expense={expense} />

      <div className="gold-divider" />

      <div className="dashboard-grid">
        <div className="dashboard-grid__list">
          <Filters
            typeFilter={typeFilter}
            onTypeChange={setTypeFilter}
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
            search={search}
            onSearchChange={setSearch}
          />
          <TransactionList transactions={filtered} onEdit={openEdit} onDelete={handleDelete} />
        </div>

        <div className="dashboard-grid__aside">
          <CategoryChart expenseByCategory={expenseByCategory} monthLabel={monthLabel(currentMonthKey)} />
        </div>
      </div>

      {formOpen && (
        <TransactionForm
          initial={editingTx}
          onSave={handleSave}
          onClose={() => { setFormOpen(false); setEditingTx(null); }}
        />
      )}

      <button className="fab" onClick={openNew} aria-label="Add new entry">+</button>
    </div>
  );
}
