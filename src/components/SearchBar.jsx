

function SearchBar({ searchTerm, onSearchChange, resultCount, totalCount }) {
  const isFiltering = searchTerm.trim().length > 0;

  return (
    <section className="search" aria-label="Search students">
      <div className="search__field">
        {/* Decorative search icon */}
        <svg
          className="search__icon"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.9" />
          <path
            d="m16 16 4.5 4.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>

        <input
          id="student-search"
          className="search__input"
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by name or course…"
          aria-label="Search students by name or course"
          autoComplete="off"
          spellCheck="false"
        />

        {/* Clear button appears only while there is text to clear */}
        {isFiltering && (
          <button
            type="button"
            className="search__clear"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Live result counter — aria-live so screen readers announce changes */}
      <p className="search__meta" aria-live="polite">
        {isFiltering ? (
          <>
            Showing <strong>{resultCount}</strong> of {totalCount} students for{' '}
            <span className="search__term">“{searchTerm.trim()}”</span>
          </>
        ) : (
          <>
            Showing all <strong>{totalCount}</strong> students
          </>
        )}
      </p>
    </section>
  );
}

export default SearchBar;
