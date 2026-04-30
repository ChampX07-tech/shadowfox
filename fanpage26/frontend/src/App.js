import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { useState } from "react";

import Home from "./Home";
import Players from "./Players";
import Matches from "./Matches";
import Login from "./Login";
import Chat from "./Chat";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null); // update UI instantly
  };

  return (
    <div className={darkMode ? "dark" : "light"}>
      <BrowserRouter>

        <nav className="navbar">
          <h2 className="logo-text">CSK 💛</h2>

          <div className="nav-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/players">Players</NavLink>
            <NavLink to="/matches">Matches</NavLink>
            <NavLink to="/chat">Chat</NavLink>
            <NavLink to="/login">Login</NavLink>
          </div>

          {/* User + Logout */}
          {user ? (
            <>
              <span>Hi, {user}</span>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <span>Guest</span>
          )}

          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀" : "🌙"}
          </button>
        </nav>

        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/players" element={<Players />} />
            <Route path="/matches" element={<Matches />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
          </Routes>
        </div>

      </BrowserRouter>
    </div>
  );
}

export default App;