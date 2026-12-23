
function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        {/* PeerSpace logo + application name */}
        <a className="brand" href="#top" aria-label="PeerSpace home">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none">
              <path
                d="M14 18L24 12L34 18M14 30L24 36L34 30M14 18V30M34 18V30"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.8"
              />
              <circle cx="14" cy="18" r="5" fill="currentColor" />
              <circle cx="34" cy="18" r="5" fill="#2DD4BF" />
              <circle cx="24" cy="36" r="5" fill="currentColor" />
            </svg>
          </span>

          <span className="brand__text">
            <span className="brand__name">
              Peer<span className="brand__name--accent">Space</span>
            </span>
            <span className="brand__tagline">
              Your student community
            </span>
          </span>
        </a>

        {/* Navigation */}
        <nav className="site-nav" aria-label="Primary">
          <a href="#directory">Directory</a>
          <a href="#about">About</a>
          <span className="site-nav__badge">Cohort 2026</span>
        </nav>
      </div>
    </header>
  );
}

export default Header;
