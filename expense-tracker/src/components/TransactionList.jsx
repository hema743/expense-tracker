import TransactionItem from './TransactionItem';

export default function TransactionList({ transactions, onEdit, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__crest" aria-hidden="true">⚜</div>
        <p className="empty-state__title">The ledger page is bare</p>
        <p className="empty-state__body">No entries match here yet. Inscribe a new one, or loosen your filters.</p>
      </div>
    );
  }

  return (
    <ul className="tx-list">
      {transactions.map((tx) => (
        <TransactionItem key={tx.id} tx={tx} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  );
}
