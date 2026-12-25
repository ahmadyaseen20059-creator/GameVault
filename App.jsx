import { useCallback, useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Home from "./pages/home";
import Register from "./pages/register";
import Login from "./pages/login";
import About from "./pages/about";
import Navbar from "./components/Navbar";
import Notice from "./components/Notice";
import { apiRequest } from "./config/api";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authError, setAuthError] = useState("");
  const [authAttempt, setAuthAttempt] = useState(0);
  const [loggingOut, setLoggingOut] = useState(false);
  const [notice, setNotice] = useState(null);
  const navigate = useNavigate();

  // Restore the session after a page refresh
  useEffect(() => {
    let ignore = false;

    apiRequest("/api/auth/me")
      .then((data) => {
        if (!ignore) setUser(data.user);
      })
      .catch((err) => {
        // 401 simply means "not logged in"
        if (!ignore && err.status !== 401) setAuthError(err.message);
      })
      .finally(() => {
        if (!ignore) setCheckingAuth(false);
      });

    return () => {
      ignore = true;
    };
  }, [authAttempt]);

  // Success messages disappear after a few seconds
  useEffect(() => {
    if (notice?.type !== "success") return;

    const timer = setTimeout(() => setNotice(null), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  const showNotice = useCallback((text, type = "success") => {
    setNotice({ text, type });
  }, []);

  const handleSessionExpired = useCallback(() => {
    setUser(null);
    setNotice({ text: "Your session has ended. Please log in again.", type: "error" });
  }, []);

  function handleLogin(loggedInUser, message) {
    setUser(loggedInUser);
    showNotice(message);
  }

  async function handleLogout() {
    setLoggingOut(true);

    try {
      await apiRequest("/api/auth/logout", { method: "POST" });

      // Only reached when the server confirmed the logout
      setUser(null);
      navigate("/login");
      showNotice("You have logged out.");
    } catch (err) {
      showNotice(`Logout failed: ${err.message}`, "error");
    } finally {
      setLoggingOut(false);
    }
  }

  function retryAuth() {
    setCheckingAuth(true);
    setAuthError("");
    setAuthAttempt((attempt) => attempt + 1);
  }

  if (checkingAuth) {
    return <p className="message">Checking login... (the server may take a minute to wake up)</p>;
  }

  if (authError) {
    return (
      <div className="message error" role="alert">
        <p>{authError}</p>
        <button onClick={retryAuth}>Try Again</button>
      </div>
    );
  }

  return (
    <div>
      <Navbar user={user} onLogout={handleLogout} loggingOut={loggingOut} />
      <Notice notice={notice} onClose={() => setNotice(null)} />

      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <Home
                user={user}
                onNotice={showNotice}
                onSessionExpired={handleSessionExpired}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route path="/about" element={<About />} />

        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <Login onLogin={handleLogin} />}
        />

        <Route
          path="/register"
          element={user ? <Navigate to="/" replace /> : <Register onRegister={handleLogin} />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
