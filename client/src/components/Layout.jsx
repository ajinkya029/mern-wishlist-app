import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Heart, LayoutDashboard, LogOut, Plus, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const signOut = () => {
    logout();
    navigate("/login");
  };
  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <span className="brand-mark">
            <Heart size={19} fill="currentColor" />
          </span>
          <span>
            Wishful<span className="brand-dot">.</span>
          </span>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav">
          <NavLink to="/" end onClick={() => setMobileOpen(false)}>
            <LayoutDashboard size={18} /> Overview
          </NavLink>
          <NavLink to="/new" onClick={() => setMobileOpen(false)}>
            <Plus size={18} /> Add to wishlist
          </NavLink>
        </nav>
        <div className="sidebar-bottom">
          <div className="user-card">
            <div className="avatar">{user?.name?.charAt(0)?.toUpperCase()}</div>
            <div className="user-meta">
              <strong>{user?.name}</strong>
              <span>{user?.email}</span>
            </div>
            <button
              className="icon-button logout"
              onClick={signOut}
              title="Sign out"
            >
              <LogOut size={17} />
            </button>
          </div>
          <div className="sidebar-foot">
            A little place for big wishes <span>✳</span>
          </div>
        </div>
      </aside>
      {mobileOpen && (
        <button
          className="mobile-scrim"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        />
      )}
      <main className="main-area">
        <header className="mobile-header">
          <button
            className="icon-button"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
          <span className="brand-mini">
            Wishful<span className="brand-dot">.</span>
          </span>
        </header>
        <div className="page-wrap">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
