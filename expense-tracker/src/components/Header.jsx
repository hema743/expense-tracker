export default function Header({ onNewEntry }) {
  return (
    <header className="ledger-header">
      <div className="ledger-header__brand">
        <div className="ledger-header__crest" aria-hidden="true">⚜</div>
        <div>
          
          <h1 className="ledger-header__title">Expense Tracker</h1>
        </div>
      </div>
      <button className="btn btn--gold" onClick={onNewEntry}>
        <span className="btn__glyph" aria-hidden="true">+</span>
        New Entry
      </button>
    </header>
  );
}
