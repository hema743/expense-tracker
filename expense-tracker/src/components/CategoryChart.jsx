import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { getCategory, CHART_PALETTE } from '../utils/categories';
import { formatCurrency } from '../utils/format';

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0];
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{item.name}</p>
      <p className="chart-tooltip__value">{formatCurrency(item.value)}</p>
    </div>
  );
}

export default function CategoryChart({ expenseByCategory, monthLabel }) {
  const data = Object.entries(expenseByCategory)
    .map(([id, total]) => ({ id, name: getCategory(id).label, value: total }))
    .sort((a, b) => b.value - a.value);

  const totalExpense = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="chart-card">
      <p className="chart-card__eyebrow">{monthLabel}</p>
      <h3 className="chart-card__title">Where the Gold Went</h3>

      {data.length === 0 ? (
        <p className="chart-card__empty">No expenses recorded this month.</p>
      ) : (
        <>
          <div className="chart-card__chart">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="62%"
                  outerRadius="92%"
                  paddingAngle={2}
                  stroke="none"
                >
                  {data.map((entry, i) => (
                    <Cell key={entry.id} fill={CHART_PALETTE[i % CHART_PALETTE.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-card__center">
              <p className="chart-card__center-label">Total</p>
              <p className="chart-card__center-value">{formatCurrency(totalExpense)}</p>
            </div>
          </div>

          <ul className="chart-legend">
            {data.map((entry, i) => (
              <li key={entry.id} className="chart-legend__item">
                <span
                  className="chart-legend__swatch"
                  style={{ background: CHART_PALETTE[i % CHART_PALETTE.length] }}
                  aria-hidden="true"
                />
                <span className="chart-legend__name">{entry.name}</span>
                <span className="chart-legend__value">{formatCurrency(entry.value)}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
