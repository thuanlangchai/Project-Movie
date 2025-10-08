import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getToken, clearToken } from "../api/token";

export default function Navbar() {
  const nav = useNavigate();
  const token = getToken();

  const logout = () => {
    clearToken();
    nav("/login");
  };

  return (
    <nav className="topbar">
      <div className="topbar-inner">
        <div className="logo">🎬 <span>MoviesApp</span></div>
        <div className="links">
          <Link to="/">Home</Link>
          {token && <Link to="/admin">Admin</Link>}
          {!token && <Link to="/login">Login</Link>}
          {!token && <Link to="/register">Register</Link>}
          {token && <button onClick={logout} className="btn ghost">Logout</button>}
        </div>
      </div>

      <style>{`
        .topbar{position:sticky;top:0;z-index:40;background:linear-gradient(180deg,rgba(88,28,135,.65),rgba(17,24,39,.55));backdrop-filter: blur(10px);border-bottom:1px solid rgba(167,139,250,.35)}
        .topbar-inner{max-width:1200px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;padding:10px 16px}
        .logo{display:flex;align-items:center;gap:8px;font-weight:800;color:#a78bfa}
        .links{display:flex;align-items:center;gap:12px}
        .links a{color:#e5e7eb;text-decoration:none}
        .links a:hover{color:#fff}
      `}</style>
    </nav>
  );
}
