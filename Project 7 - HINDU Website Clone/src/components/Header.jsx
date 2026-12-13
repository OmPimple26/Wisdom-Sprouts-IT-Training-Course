import Weather from "./Weather";

const Header = () => {
  return (
    <>
      <div className="top-strip">
        <div className="container top-strip-content">
          <span>Thursday, December 10, 2026</span>
          <span>Read. Understand. Explore.</span>
          <Weather />
        </div>
      </div>

      <header className="main-header">
        <div className="container header-content">
          <div className="header-logo">
            <h1>The Hindu</h1>
            <p>Independent Journalism Since 1878</p>
          </div>

          <div className="header-right">
            <span>Latest News</span>
            <span>Today's Paper</span>
            <button className="subscribe-btn">
              Subscribe
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
