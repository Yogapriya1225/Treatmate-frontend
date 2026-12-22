import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  UtensilsCrossed,
  Menu,
  X,
  User,
  LogOut,
  CalendarHeart,
  BarChart3,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home', end: true },
    { to: '/explore', label: 'Explore Food' },
    { to: '/create-treat', label: 'Plan with Friends' },
    { to: '/my-plans', label: 'My Plans' },
  ];

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur shadow-nav">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-charcoal transition hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
            <UtensilsCrossed className="h-5 w-5" />
          </span>
          <div className="leading-none">
            <span className="text-xl font-extrabold tracking-tight text-charcoal">
              Treat<span className="text-brand">Mate</span>
            </span>
            <span className="hidden text-[10px] font-medium text-charcoal-subtle sm:block">
              Campus Group Food Planner
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-brand-light text-brand'
                    : 'text-charcoal-light hover:bg-surface hover:text-charcoal'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((o) => !o)}
                className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-sm font-semibold text-charcoal transition hover:border-brand/50"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-light text-xs font-bold text-brand">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
                <span className="max-w-[120px] truncate">{user?.name?.split(' ')[0]}</span>
                <ChevronDown className="h-4 w-4 text-charcoal-muted" />
              </button>

              {profileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setProfileOpen(false)}
                  />
                  <div className="absolute right-0 z-20 mt-2 w-56 rounded-2xl border border-gray-100 bg-white p-2 shadow-card-hover">
                    <div className="border-b border-gray-100 px-3 py-2">
                      <p className="truncate text-sm font-bold text-charcoal">{user?.name}</p>
                      <p className="truncate text-xs text-charcoal-muted">{user?.college}</p>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="mt-1 flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-charcoal-light hover:bg-surface hover:text-charcoal"
                    >
                      <User className="h-4 w-4" /> Profile & Preferences
                    </Link>
                    <Link
                      to="/my-plans"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-charcoal-light hover:bg-surface hover:text-charcoal"
                    >
                      <CalendarHeart className="h-4 w-4" /> My Plans
                    </Link>
                    <Link
                      to="/analytics"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-charcoal-light hover:bg-surface hover:text-charcoal"
                    >
                      <BarChart3 className="h-4 w-4" /> Demo Analytics
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" /> Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-4 py-2 text-sm font-semibold text-charcoal transition hover:bg-surface hover:text-brand"
              >
                Login
              </Link>
              <Link to="/register" className="btn-primary py-2">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="inline-flex items-center justify-center rounded-xl p-2 text-charcoal hover:bg-surface md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    isActive
                      ? 'bg-brand-light text-brand'
                      : 'text-charcoal-light hover:bg-surface'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/analytics"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-charcoal-light hover:bg-surface"
            >
              Demo Analytics
            </Link>
          </div>

          <div className="mt-4 border-t border-gray-100 pt-4">
            {isAuthenticated ? (
              <div className="flex flex-col gap-2">
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary w-full"
                >
                  <User className="h-4 w-4" /> Profile ({user?.name?.split(' ')[0]})
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary w-full"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
