import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import toast from 'react-hot-toast';
import { UserCircleIcon } from '@heroicons/react/24/outline';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', email: user?.email || '' });
  const [saving, setSaving] = useState(false);
  const [pwForm, setPwForm] = useState({ old_password: '', new_password: '', confirm_password: '' });
  const [changingPw, setChangingPw] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await updateProfile({ name: form.name, phone: form.phone });
    } catch { toast.error('Failed to update profile'); } finally { setSaving(false); }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (pwForm.new_password !== pwForm.confirm_password) { toast.error('Passwords do not match'); return; }
    try {
      setChangingPw(true);
      await authService.changePassword({ old_password: pwForm.old_password, new_password: pwForm.new_password });
      toast.success('Password changed successfully');
      setPwForm({ old_password: '', new_password: '', confirm_password: '' });
    } catch { toast.error('Failed to change password. Check your current password.'); } finally { setChangingPw(false); }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 space-y-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Profile</h1>

      {/* Avatar */}
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-brand-100 dark:bg-brand-900 flex items-center justify-center text-brand-600 dark:text-brand-400 font-bold text-2xl">
          {user?.name?.[0]?.toUpperCase() || <UserCircleIcon className="h-8 w-8" />}
        </div>
        <div>
          <p className="font-semibold text-gray-900 dark:text-white">{user?.name}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">{user?.role?.toLowerCase()} · {user?.email}</p>
        </div>
      </div>

      {/* Profile form */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="font-bold text-gray-900 dark:text-white mb-4">Personal Information</h2>
        <form onSubmit={handleSave} className="space-y-4">
          {[
            { label: 'Full Name', name: 'name', type: 'text' },
            { label: 'Email', name: 'email', type: 'email', disabled: true },
            { label: 'Phone', name: 'phone', type: 'tel' },
          ].map(({ label, name, type, disabled }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
              <input type={type} value={form[name]} onChange={e => setForm({ ...form, [name]: e.target.value })}
                disabled={disabled}
                className={`w-full rounded-xl bg-gray-100 dark:bg-gray-700 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-gray-100 ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`} />
            </div>
          ))}
          <button type="submit" disabled={saving} className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-2.5 rounded-xl disabled:opacity-60">
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </form>
      </div>

      {/* Change password */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="font-bold text-gray-900 dark:text-white mb-4">Change Password</h2>
        <form onSubmit={handleChangePassword} className="space-y-4">
          {[
            { label: 'Current Password', name: 'old_password' },
            { label: 'New Password', name: 'new_password' },
            { label: 'Confirm New Password', name: 'confirm_password' },
          ].map(({ label, name }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
              <input type="password" value={pwForm[name]} onChange={e => setPwForm({ ...pwForm, [name]: e.target.value })}
                required
                className="w-full rounded-xl bg-gray-100 dark:bg-gray-700 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-gray-100" />
            </div>
          ))}
          <button type="submit" disabled={changingPw} className="bg-gray-800 dark:bg-gray-700 hover:bg-gray-900 dark:hover:bg-gray-600 text-white font-semibold px-6 py-2.5 rounded-xl disabled:opacity-60">
            {changingPw ? 'Changing…' : 'Change Password'}
          </button>
        </form>
      </div>
    </div>
  );
}