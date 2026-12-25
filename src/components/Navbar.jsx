import { Link } from "react-router-dom";

function Navbar({ user, onLogout, loggingOut }) {
  return (
    <nav className="navbar">
      <h2>GameVault 🎮</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>

        {user ? (
          <>
            <span className="welcome">Welcome, {user.username}</span>
            <button onClick={onLogout} disabled={loggingOut}>
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
