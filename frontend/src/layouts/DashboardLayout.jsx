import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  HomeIcon,
  BuildingOfficeIcon,
  PlusCircleIcon,
  UserGroupIcon,
  CalendarIcon,
  ChartBarIcon,
  DocumentTextIcon,
  ShieldCheckIcon,
  FlagIcon,
  HomeModernIcon,
  ArrowRightOnRectangleIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

const navConfig = {
  seller: [
    { to: '/seller', label: 'Dashboard', icon: HomeIcon, end: true },
    { to: '/seller/properties', label: 'My Properties', icon: BuildingOfficeIcon },
    { to: '/seller/create', label: 'Add Property', icon: PlusCircleIcon },
  ],
  agent: [
    { to: '/agent', label: 'Dashboard', icon: HomeIcon, end: true },
    { to: '/agent/leads', label: 'Leads', icon: UserGroupIcon },
    { to: '/agent/visits', label: 'Site Visits', icon: CalendarIcon },
  ],
  tenant: [
    { to: '/tenant', label: 'Dashboard', icon: HomeIcon, end: true },
    { to: '/tenant/applications', label: 'Applications', icon: DocumentTextIcon },
    { to: '/tenant/maintenance', label: 'Maintenance', icon: WrenchScrewdriverIcon },
    { to: '/saved', label: 'Saved Properties', icon: HomeModernIcon },
  ],
  admin: [
    { to: '/admin', label: 'Dashboard', icon: HomeIcon, end: true },
    { to: '/admin/properties', label: 'Properties', icon: BuildingOfficeIcon },
    { to: '/admin/users', label: 'Users', icon: UserGroupIcon },
    { to: '/admin/reports', label: 'Reports', icon: FlagIcon },
  ],
};

export default function DashboardLayout({ role }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = navConfig[role] || [];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-950">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex-shrink-0">
        {/* Logo */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <Link to="/" className="flex items-center gap-2">
            <HomeModernIcon className="h-6 w-6 text-brand-500" />
            <span className="font-bold text-gray-900 dark:text-white">
              Namma<span className="text-brand-500">Nest</span>
            </span>
          </Link>
        </div>

        {/* User info */}
        {user && (
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              {user.profile_photo ? (
                <img src={user.profile_photo} alt="" className="h-10 w-10 rounded-full object-cover" />
              ) : (
                <div className="h-10 w-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-bold">
                  {user.name?.[0]?.toUpperCase()}
                </div>
              )}
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user.role.toLowerCase()}</p>
              </div>
            </div>
          </div>
        )}

        {/* Nav links */}
        <nav className="flex-grow p-4 space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
                }`
              }
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom actions */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <HomeModernIcon className="h-5 w-5" />
            Back to Site
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-grow overflow-auto">
        {/* Mobile top bar */}
        <div className="md:hidden flex items-center justify-between p-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
          <Link to="/" className="font-bold text-brand-500">NammaNest</Link>
          <span className="text-sm text-gray-500 capitalize">{role} Panel</span>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden flex overflow-x-auto gap-2 px-4 py-2 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="p-4 md:p-8 max-w-7xl">
          <Outlet />
        </div>
      </div>
    </div>
  );
}