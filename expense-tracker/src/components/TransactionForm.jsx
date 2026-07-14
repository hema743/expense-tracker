import { useEffect, useState } from 'react';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../utils/categories';

const emptyForm = {
  type: 'expense',
  category: EXPENSE_CATEGORIES[0].id,
  description: '',
  amount: '',
  date: new Date().toISOString().slice(0, 10),
};

export default function TransactionForm({ initial, onSave, onClose }) {
  const [form, setForm] = useState(initial ? { ...initial, amount: String(initial.amount) } : emptyForm);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(initial ? { ...initial, amount: String(initial.amount) } : emptyForm);
  }, [initial]);

  const categories = form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  function handleTypeChange(type) {
    const nextCategories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    setForm((f) => ({ ...f, type, category: nextCategories[0].id }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const amountNum = Number(form.amount);
    if (!form.description.trim()) {
      setError('Give this entry a short description.');
      return;
    }
    if (!amountNum || amountNum <= 0) {
      setError('Enter an amount greater than zero.');
      return;
    }
    if (!form.date) {
      setError('Choose a date for this entry.');
      return;
    }
    setError('');
    onSave({
      id: initial?.id ?? crypto.randomUUID(),
      type: form.type,
      category: form.category,
      description: form.description.trim(),
      amount: amountNum,
      date: form.date,
    });
  }

  return (
    <div className="form-overlay" role="dialog" aria-modal="true" aria-label={initial ? 'Edit entry' : 'New entry'}>
      <div className="form-panel">
        <div className="form-panel__header">
          <h2>{initial ? 'Amend Entry' : 'Inscribe New Entry'}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close form">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="ledger-form">
          <div className="filters__toggle filters__toggle--full" role="group" aria-label="Entry type">
            <button
              type="button"
              className={`toggle-btn ${form.type === 'expense' ? 'toggle-btn--active toggle-btn--expense' : ''}`}
              onClick={() => handleTypeChange('expense')}
            >
              Expense
            </button>
            <button
              type="button"
              className={`toggle-btn ${form.type === 'income' ? 'toggle-btn--active toggle-btn--income' : ''}`}
              onClick={() => handleTypeChange('income')}
            >
              Income
            </button>
          </div>

          <label className="field">
            <span className="field__label">Description</span>
            <input
              className="text-field"
              type="text"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              placeholder="e.g. Grocery run, freelance payment…"
              maxLength={80}
            />
          </label>

          <div className="field-row">
            <label className="field">
              <span className="field__label">Amount (₹)</span>
              <input
                className="text-field"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={form.amount}
                onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                placeholder="0.00"
              />
            </label>
            <label className="field">
              <span className="field__label">Date</span>
              <input
                className="text-field"
                type="date"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              />
            </label>
          </div>

          <label className="field">
            <span className="field__label">Category</span>
            <select
              className="select-field select-field--full"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.glyph}  {c.label}</option>
              ))}
            </select>
          </label>

          {error && <p className="field-error" role="alert">{error}</p>}

          <div className="ledger-form__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn--gold">
              {initial ? 'Save Changes' : 'Add to Ledger'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
