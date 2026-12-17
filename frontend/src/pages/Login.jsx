import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HomeModernIcon, EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import { DEMO_USERS } from '../utils/constants';
import toast from 'react-hot-toast';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const user = await login(email, password);
      // Redirect based on role
      const roleRoutes = {
        ADMIN: '/admin', AGENT: '/agent',
        SELLER: '/seller', OWNER: '/seller',
        BUYER: '/', TENANT: '/tenant',
      };
      navigate(roleRoutes[user.role] || from, { replace: true });
    } catch (err) {
      const msg = err?.response?.data?.detail
        || err?.response?.data?.non_field_errors?.[0]
        || 'Invalid email or password';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (demoUser) => {
    setEmail(demoUser.email);
    setPassword(demoUser.password);
    try {
      setLoading(true);
      const user = await login(demoUser.email, demoUser.password);
      const roleRoutes = {
        ADMIN: '/admin', AGENT: '/agent',
        SELLER: '/seller', OWNER: '/seller',
        BUYER: '/', TENANT: '/tenant',
      };
      navigate(roleRoutes[user.role] || '/', { replace: true });
    } catch {
      toast.error('Demo login failed. Make sure backend seed data is loaded.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-orange-50 dark:from-gray-950 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <HomeModernIcon className="h-8 w-8 text-brand-500" />
          <span className="text-2xl font-bold text-gray-900 dark:text-white">
            Namma<span className="text-brand-500">Nest</span>
          </span>
        </Link>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Welcome back</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-brand-500 hover:text-brand-600 font-medium">
              Register
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="w-full rounded-xl bg-gray-100 dark:bg-gray-700 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-gray-100 placeholder-gray-400 transition"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
                <button type="button" className="text-xs text-brand-500 hover:text-brand-600">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full rounded-xl bg-gray-100 dark:bg-gray-700 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-gray-100 placeholder-gray-400 transition pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPw ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-60 mt-2"
            >
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 border-t border-gray-100 dark:border-gray-700 pt-5">
            <p className="text-xs text-center text-gray-400 mb-3">Quick demo login</p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_USERS.slice(0, 4).map((d) => (
                <button
                  key={d.email}
                  onClick={() => handleDemoLogin(d)}
                  disabled={loading}
                  className="text-xs py-2 px-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-brand-50 dark:hover:bg-brand-900/20 hover:text-brand-600 dark:hover:text-brand-400 transition-colors disabled:opacity-50 text-left"
                >
                  <span className="block font-medium capitalize">{d.role.toLowerCase()}</span>
                  <span className="text-gray-400 dark:text-gray-500 text-xs">{d.email}</span>
                </button>
              ))}
            </div>
            <p className="text-xs text-center text-gray-400 mt-2">Password: Demo@1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}