function TopBar() {
  return (
    <header className="top-bar">
      <div className="arrows">
        <button className="arrow-button">‹</button>
        <button className="arrow-button">›</button>
      </div>

      <div className="account-buttons">
        <button className="signup-button">Sign up</button>
        <button className="login-button">Log in</button>
      </div>
    </header>
  );
}

export default TopBar;