import { formatCurrency } from '../utils/format';

export default function SummaryCards({ balance, income, expense }) {
  return (
    <section className="plaques" aria-label="Treasury summary">
      <div className="plaque plaque--balance">
        <p className="plaque__label">Treasury Balance</p>
        <p className="plaque__value">{formatCurrency(balance)}</p>
        <div className="plaque__crestline" aria-hidden="true" />
      </div>
      <div className="plaque plaque--income">
        <p className="plaque__label">Income Received</p>
        <p className="plaque__value plaque__value--income">{formatCurrency(income)}</p>
        <div className="plaque__crestline" aria-hidden="true" />
      </div>
      <div className="plaque plaque--expense">
        <p className="plaque__label">Expenses Paid</p>
        <p className="plaque__value plaque__value--expense">{formatCurrency(expense)}</p>
        <div className="plaque__crestline" aria-hidden="true" />
      </div>
    </section>
  );
}
