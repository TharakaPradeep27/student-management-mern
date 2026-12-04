function Navbar({ userName, onLogout }) {
  return (
    <nav className="navbar">
      <h2>Student Manager</h2>
      <div className="navbar-right">
        <span>{userName || "User"}</span>
        {onLogout && (
          <button type="button" className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
