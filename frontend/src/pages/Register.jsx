import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HomeModernIcon, EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import { ROLES } from '../utils/constants';
import toast from 'react-hot-toast';

const ROLE_OPTIONS = [
  { value: 'BUYER', label: 'Buyer', desc: 'Looking to purchase a property', icon: '🏠' },
  { value: 'TENANT', label: 'Tenant', desc: 'Looking to rent a property', icon: '🔑' },
  { value: 'SELLER', label: 'Seller / Owner', desc: 'Want to sell or rent out property', icon: '🏗️' },
  { value: 'AGENT', label: 'Agent', desc: 'Real estate professional', icon: '🤝' },
];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1: role, 2: details
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: '',
  });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.phone.trim()) errs.phone = 'Phone is required';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 8) errs.password = 'Min 8 characters';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    try {
      setLoading(true);
      await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role: form.role || 'BUYER',
      });
      const roleRoutes = {
        ADMIN: '/admin', AGENT: '/agent',
        SELLER: '/seller', OWNER: '/seller',
        BUYER: '/', TENANT: '/tenant',
      };
      navigate(roleRoutes[form.role] || '/', { replace: true });
    } catch (err) {
      const data = err?.response?.data;
      if (data) {
        const fieldErrors = {};
        Object.entries(data).forEach(([key, val]) => {
          fieldErrors[key] = Array.isArray(val) ? val[0] : val;
        });
        setErrors(fieldErrors);
        toast.error('Please fix the errors below');
      } else {
        toast.error('Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-orange-50 dark:from-gray-950 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <HomeModernIcon className="h-8 w-8 text-brand-500" />
          <span className="text-2xl font-bold text-gray-900 dark:text-white">
            Namma<span className="text-brand-500">Nest</span>
          </span>
        </Link>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
          {/* Progress bar */}
          <div className="h-1 bg-gray-100 dark:bg-gray-700">
            <div
              className="h-full bg-brand-500 transition-all duration-300"
              style={{ width: step === 1 ? '50%' : '100%' }}
            />
          </div>

          <div className="p-8">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {step === 1 ? 'I am looking to…' : 'Create your account'}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
              {step === 1
                ? 'Choose your role to personalise your experience'
                : <>Already have an account?{' '}
                    <Link to="/login" className="text-brand-500 hover:text-brand-600 font-medium">Sign in</Link>
                  </>
              }
            </p>

            {step === 1 ? (
              /* Role selection */
              <div className="space-y-3">
                {ROLE_OPTIONS.map(({ value, label, desc, icon }) => (
                  <button
                    key={value}
                    onClick={() => { setForm({ ...form, role: value }); setStep(2); }}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                      form.role === value
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-brand-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                    }`}
                  >
                    <span className="text-2xl">{icon}</span>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">{label}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{desc}</p>
                    </div>
                    <svg className="ml-auto h-5 w-5 text-gray-300 dark:text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>
            ) : (
              /* Account details form */
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Role reminder */}
                <div className="flex items-center gap-2 bg-brand-50 dark:bg-brand-900/20 rounded-xl px-3 py-2">
                  <span className="text-xs text-brand-700 dark:text-brand-400 font-medium">
                    Registering as: {ROLE_OPTIONS.find(r => r.value === form.role)?.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="ml-auto text-xs text-brand-500 hover:text-brand-600 underline"
                  >
                    Change
                  </button>
                </div>

                <Field
                  label="Full Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Ramesh Kumar"
                  error={errors.name}
                  required
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  error={errors.email}
                  required
                />
                <Field
                  label="Phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 99999 99999"
                  error={errors.phone}
                  required
                />

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPw ? 'text' : 'password'}
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Min. 8 characters"
                      required
                      className={`w-full rounded-xl bg-gray-100 dark:bg-gray-700 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-gray-100 placeholder-gray-400 pr-12 ${errors.password ? 'ring-2 ring-red-500' : ''}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw(!showPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                      {showPw ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
                </div>

                <Field
                  label="Confirm Password"
                  name="confirmPassword"
                  type="password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repeat your password"
                  error={errors.confirmPassword}
                  required
                />

                <p className="text-xs text-gray-400">
                  By registering, you agree to our{' '}
                  <Link to="/terms" className="text-brand-500 hover:underline">Terms</Link> and{' '}
                  <Link to="/privacy" className="text-brand-500 hover:underline">Privacy Policy</Link>.
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-60"
                >
                  {loading ? 'Creating account…' : 'Create Account'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, name, type = 'text', value, onChange, placeholder, error, required }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`w-full rounded-xl bg-gray-100 dark:bg-gray-700 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-gray-100 placeholder-gray-400 transition ${error ? 'ring-2 ring-red-500' : ''}`}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}