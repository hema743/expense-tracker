import { ALL_CATEGORIES } from '../utils/categories';

export default function Filters({
  typeFilter, onTypeChange,
  categoryFilter, onCategoryChange,
  search, onSearchChange,
}) {
  return (
    <section className="filters" aria-label="Filter transactions">
      <div className="filters__toggle" role="group" aria-label="Filter by type">
        {['all', 'income', 'expense'].map((t) => (
          <button
            key={t}
            className={`toggle-btn ${typeFilter === t ? 'toggle-btn--active' : ''}`}
            onClick={() => onTypeChange(t)}
            aria-pressed={typeFilter === t}
          >
            {t === 'all' ? 'All' : t === 'income' ? 'Income' : 'Expense'}
          </button>
        ))}
      </div>

      <select
        className="select-field"
        value={categoryFilter}
        onChange={(e) => onCategoryChange(e.target.value)}
        aria-label="Filter by category"
      >
        <option value="all">All categories</option>
        {ALL_CATEGORIES.map((c) => (
          <option key={c.id} value={c.id}>{c.label}</option>
        ))}
      </select>

      <input
        type="search"
        className="search-field"
        placeholder="Search entries…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search transactions by description"
      />
    </section>
  );
}
