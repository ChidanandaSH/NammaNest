import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCompare } from '../../context/CompareContext';
import {
  Bars3Icon,
  XMarkIcon,
  MagnifyingGlassIcon,
  HeartIcon,
  BellIcon,
  SunIcon,
  MoonIcon,
  ChevronDownIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
  HomeModernIcon,
} from '@heroicons/react/24/outline';
import { ROLES } from '../../utils/constants';

function useDarkMode() {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem('darkMode');
    return stored === 'true';
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', dark);
  }, [dark]);

  return [dark, setDark];
}

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { compareList } = useCompare();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [dark, setDark] = useDarkMode();

  const dashboardPath = () => {
    if (!user) return '/login';
    switch (user.role) {
      case ROLES.ADMIN: return '/admin';
      case ROLES.AGENT: return '/agent';
      case ROLES.SELLER:
      case ROLES.OWNER: return '/seller';
      case ROLES.TENANT:
      case ROLES.BUYER: return '/tenant';
      default: return '/profile';
    }
  };

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <HomeModernIcon className="h-8 w-8 text-brand-500" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              Namma<span className="text-brand-500">Nest</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <NavLink
              to="/search?listing_type=SALE"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${isActive ? 'text-brand-600' : 'text-gray-600 dark:text-gray-300 hover:text-brand-600'}`
              }
            >
              Buy
            </NavLink>
            <NavLink
              to="/search?listing_type=RENT"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${isActive ? 'text-brand-600' : 'text-gray-600 dark:text-gray-300 hover:text-brand-600'}`
              }
            >
              Rent
            </NavLink>
            <NavLink
              to="/seller/create"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${isActive ? 'text-brand-600' : 'text-gray-600 dark:text-gray-300 hover:text-brand-600'}`
              }
            >
              Post Property
            </NavLink>
            <NavLink
              to="/agents"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${isActive ? 'text-brand-600' : 'text-gray-600 dark:text-gray-300 hover:text-brand-600'}`
              }
            >
              Agents
            </NavLink>
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {/* Dark mode toggle */}
            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
              aria-label="Toggle dark mode"
            >
              {dark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
            </button>

            {/* Compare badge */}
            {compareList.length > 0 && (
              <Link
                to="/compare"
                className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span className="absolute -top-0.5 -right-0.5 bg-brand-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {compareList.length}
                </span>
              </Link>
            )}

            {isAuthenticated ? (
              <>
                {/* Saved */}
                <Link
                  to="/saved"
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
                >
                  <HeartIcon className="h-5 w-5" />
                </Link>

                {/* Profile dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-brand-600 transition-colors"
                  >
                    {user.profile_photo ? (
                      <img src={user.profile_photo} alt="" className="h-8 w-8 rounded-full object-cover" />
                    ) : (
                      <UserCircleIcon className="h-8 w-8 text-gray-400" />
                    )}
                    <span className="max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
                    <ChevronDownIcon className="h-4 w-4" />
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-1 z-50">
                      <Link
                        to={dashboardPath()}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                      >
                        <UserCircleIcon className="h-4 w-4" />
                        Dashboard
                      </Link>
                      <Link
                        to="/profile"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                      >
                        <UserCircleIcon className="h-4 w-4" />
                        My Profile
                      </Link>
                      <Link
                        to="/saved"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                      >
                        <HeartIcon className="h-4 w-4" />
                        Saved Properties
                      </Link>
                      <hr className="my-1 border-gray-100 dark:border-gray-700" />
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <ArrowRightOnRectangleIcon className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-brand-600 transition-colors px-3 py-2"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="text-sm font-medium bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded-full text-gray-500"
            >
              {dark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {menuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-4 py-4 space-y-1">
          <MobileNavLink to="/search?listing_type=SALE" onClick={() => setMenuOpen(false)}>
            Buy Property
          </MobileNavLink>
          <MobileNavLink to="/search?listing_type=RENT" onClick={() => setMenuOpen(false)}>
            Rent Property
          </MobileNavLink>
          <MobileNavLink to="/seller/create" onClick={() => setMenuOpen(false)}>
            Post Property
          </MobileNavLink>
          <MobileNavLink to="/agents" onClick={() => setMenuOpen(false)}>
            Agents
          </MobileNavLink>
          {compareList.length > 0 && (
            <MobileNavLink to="/compare" onClick={() => setMenuOpen(false)}>
              Compare ({compareList.length})
            </MobileNavLink>
          )}
          <hr className="border-gray-200 dark:border-gray-700 my-2" />
          {isAuthenticated ? (
            <>
              <MobileNavLink to={dashboardPath()} onClick={() => setMenuOpen(false)}>
                Dashboard
              </MobileNavLink>
              <MobileNavLink to="/profile" onClick={() => setMenuOpen(false)}>
                My Profile
              </MobileNavLink>
              <MobileNavLink to="/saved" onClick={() => setMenuOpen(false)}>
                Saved Properties
              </MobileNavLink>
              <button
                onClick={() => { handleLogout(); setMenuOpen(false); }}
                className="block w-full text-left py-2 text-sm font-medium text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex gap-2 pt-2">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center text-sm font-medium border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center text-sm font-medium bg-brand-500 text-white py-2 rounded-lg"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

function MobileNavLink({ to, onClick, children }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `block py-2 text-sm font-medium ${isActive ? 'text-brand-600' : 'text-gray-700 dark:text-gray-300'}`
      }
    >
      {children}
    </NavLink>
  );
}
