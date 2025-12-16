function Header({ inputValue, setInputValue, onSearch }) {
  return (
    <header className="header">
      
      {/* TOP ROW */}
      <div className="header-top">
        <div className="logo">🎬 Movie Search</div>
        <div className="mode disabled">🌞 Light Mode</div>
      </div>

      {/* TABS */}
      <nav className="tabs">
        <span className="tab active">Search</span>
        <span className="tab disabled" >
          Favorites <span className="badge">0</span>
        </span>
        <span className="tab disabled">
          Watchlist <span className="badge">0</span>
        </span>
      </nav>

      {/* SEARCH BAR */}
      <div className="search-section">
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Search a movie..."
        />

        <button className="primary" onClick={onSearch}>
          Search
        </button>

        <button className="secondary" disabled={true}>
          Show Filters
        </button>
      </div>

    </header>
  );
}

export default Header;
