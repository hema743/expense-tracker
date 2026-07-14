import SealBadge from './SealBadge';
import { getCategory } from '../utils/categories';
import { formatCurrency, formatDate } from '../utils/format';

export default function TransactionItem({ tx, onEdit, onDelete }) {
  const cat = getCategory(tx.category);
  const isIncome = tx.type === 'income';

  return (
    <li className="tx-row">
      <SealBadge category={tx.category} type={tx.type} />

      <div className="tx-row__main">
        <p className="tx-row__desc">{tx.description}</p>
        <p className="tx-row__meta">{cat.label} · {formatDate(tx.date)}</p>
      </div>

      <p className={`tx-row__amount ${isIncome ? 'tx-row__amount--income' : 'tx-row__amount--expense'}`}>
        {isIncome ? '+' : '−'} {formatCurrency(tx.amount)}
      </p>

      <div className="tx-row__actions">
        <button className="icon-btn" onClick={() => onEdit(tx)} aria-label={`Edit ${tx.description}`}>✎</button>
        <button className="icon-btn icon-btn--danger" onClick={() => onDelete(tx.id)} aria-label={`Delete ${tx.description}`}>🗑</button>
      </div>
    </li>
  );
}
