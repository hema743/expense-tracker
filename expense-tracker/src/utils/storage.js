const STORAGE_KEY = 'royal-ledger:transactions';

export function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedTransactions();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return seedTransactions();
    return parsed;
  } catch {
    return seedTransactions();
  }
}

export function saveTransactions(transactions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch {
    // storage unavailable (private mode, quota, etc.) — fail silently
  }
}

function seedTransactions() {
  const today = new Date();
  const d = (offset) => {
    const dt = new Date(today);
    dt.setDate(dt.getDate() - offset);
    return dt.toISOString().slice(0, 10);
  };
  return [
    { id: crypto.randomUUID(), type: 'income', category: 'salary', description: 'Monthly salary', amount: 62000, date: d(4) },
    { id: crypto.randomUUID(), type: 'expense', category: 'bills', description: 'Electricity bill', amount: 1850, date: d(3) },
    { id: crypto.randomUUID(), type: 'expense', category: 'food', description: 'Grocery run', amount: 2340, date: d(2) },
    { id: crypto.randomUUID(), type: 'expense', category: 'transport', description: 'Fuel', amount: 1500, date: d(1) },
    { id: crypto.randomUUID(), type: 'income', category: 'investment', description: 'Dividend payout', amount: 4200, date: d(0) },
    { id: crypto.randomUUID(), type: 'expense', category: 'entertainment', description: 'Movie night', amount: 900, date: d(0) },
  ];
}
