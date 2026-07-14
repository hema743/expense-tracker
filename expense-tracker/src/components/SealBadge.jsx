import { getCategory } from '../utils/categories';

/**
 * The "seal" is this app's signature element: every transaction is stamped
 * with a wax-seal-style medallion, gold ring on the outside (the royal
 * house's mark), tinted core to say income or expense at a glance.
 */
export default function SealBadge({ category, type, size = 44 }) {
  const cat = getCategory(category);
  const isIncome = type === 'income';

  return (
    <div
      className={`seal-badge ${isIncome ? 'seal-badge--income' : 'seal-badge--expense'}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span className="seal-badge__glyph">{cat.glyph}</span>
    </div>
  );
}
