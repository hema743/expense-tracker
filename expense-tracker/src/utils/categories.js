// Category registry — used across the form, list, and chart.
// Each category carries a short glyph (rendered inside the seal badge)
// instead of an external icon library, keeping the crest motif consistent.

export const EXPENSE_CATEGORIES = [
  { id: 'food', label: 'Food & Dining', glyph: '🍽' },
  { id: 'transport', label: 'Transport', glyph: '🚘' },
  { id: 'shopping', label: 'Shopping', glyph: '🛍' },
  { id: 'bills', label: 'Bills & Utilities', glyph: '🕯' },
  { id: 'health', label: 'Health', glyph: '⚕' },
  { id: 'entertainment', label: 'Entertainment', glyph: '🎭' },
  { id: 'education', label: 'Education', glyph: '📜' },
  { id: 'other-expense', label: 'Other', glyph: '⚜' },
];

export const INCOME_CATEGORIES = [
  { id: 'salary', label: 'Salary', glyph: '👑' },
  { id: 'investment', label: 'Investment', glyph: '📈' },
  { id: 'gift', label: 'Gift', glyph: '🎁' },
  { id: 'other-income', label: 'Other', glyph: '⚜' },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export function getCategory(id) {
  return ALL_CATEGORIES.find((c) => c.id === id) || ALL_CATEGORIES[ALL_CATEGORIES.length - 1];
}

// A fixed gold-toned palette for the chart, ordered by category so the
// legend stays stable across renders.
export const CHART_PALETTE = [
  '#d4af37', '#e8c766', '#9c7d24', '#c05a3a',
  '#b8ac8c', '#8f6f22', '#f4e3ad', '#6b5518',
];
