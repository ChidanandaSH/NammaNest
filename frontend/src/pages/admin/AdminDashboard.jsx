import { useEffect, useState } from 'react';
import { adminService } from '../../services/authService';
import Spinner from '../../components/common/Spinner';
import { Link } from 'react-router-dom';
import { formatDate, timeAgo } from '../../utils/formatters';
import toast from 'react-hot-toast';
import {
  UsersIcon, BuildingOfficeIcon, FlagIcon, CheckCircleIcon, ClockIcon, ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

function StatCard({ icon: Icon, label, value, color, to }) {
  const colors = {
    blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600', green: 'bg-green-50 dark:bg-green-900/20 text-green-600',
    orange: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600', red: 'bg-red-50 dark:bg-red-900/20 text-red-600',
    purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600',
  };
  const card = (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 hover:shadow-md transition-shadow">
      <div className={`inline-flex p-2.5 rounded-xl mb-3 ${colors[color] || colors.blue}`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-2xl font-bold text-gray-900 dark:text-white">{value ?? '—'}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
    </div>
  );
  return to ? <Link to={to}>{card}</Link> : card;
}

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [pendingProperties, setPendingProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [analyticsRes, pendingRes] = await Promise.all([
        adminService.analytics(),
        adminService.properties({ status: 'PENDING_REVIEW', page_size: 10 }),
      ]);
      setAnalytics(analyticsRes.data);
      setPendingProperties(pendingRes.data.results || []);
    } catch { } finally { setLoading(false); }
  };

  const handleApprove = async (id) => {
    try {
      await adminService.approveProperty(id);
      setPendingProperties(prev => prev.filter(p => p.id !== id));
      toast.success('Property approved and set to Active');
    } catch { toast.error('Failed to approve'); }
  };

  const handleReject = async (id) => {
    const reason = prompt('Rejection reason (optional):');
    try {
      await adminService.rejectProperty(id, reason);
      setPendingProperties(prev => prev.filter(p => p.id !== id));
      toast.success('Property rejected');
    } catch { toast.error('Failed to reject'); }
  };

  if (loading) return <Spinner className="py-16" />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Platform overview and management</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={UsersIcon} label="Total Users" value={analytics?.total_users} color="blue" to="/admin/users" />
        <StatCard icon={BuildingOfficeIcon} label="Total Properties" value={analytics?.total_properties} color="green" to="/admin/properties" />
        <StatCard icon={ClockIcon} label="Pending Approval" value={analytics?.pending_properties} color="orange" />
        <StatCard icon={FlagIcon} label="Open Reports" value={analytics?.open_reports} color="red" to="/admin/reports" />
      </div>

      {/* More stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BuildingOfficeIcon} label="Active Listings" value={analytics?.active_properties} color="green" />
        <StatCard icon={CheckCircleIcon} label="Verified Properties" value={analytics?.verified_properties} color="purple" />
        <StatCard icon={UsersIcon} label="Agents" value={analytics?.total_agents} color="blue" />
        <StatCard icon={UsersIcon} label="New Users (30d)" value={analytics?.new_users_30d} color="orange" />
      </div>

      {/* Pending approvals */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <ClockIcon className="h-5 w-5 text-yellow-500" />
            Pending Property Approvals
            {pendingProperties.length > 0 && (
              <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-0.5 rounded-full">{pendingProperties.length}</span>
            )}
          </h2>
          <Link to="/admin/properties" className="text-sm text-brand-500 hover:text-brand-600 font-medium">View all →</Link>
        </div>

        {pendingProperties.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 text-gray-400">
            <CheckCircleIcon className="h-10 w-10 mx-auto mb-2 text-green-300" />
            <p>No pending approvals. All caught up!</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Property</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Owner</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Type</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase hidden lg:table-cell">Submitted</th>
                  <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {pendingProperties.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="py-3 px-4">
                      <Link to={`/property/${p.id}`} target="_blank" className="font-medium text-gray-900 dark:text-white hover:text-brand-600 block truncate max-w-[200px]">{p.title}</Link>
                      <p className="text-xs text-gray-500">{p.locality_name || p.locality?.name}, Bengaluru</p>
                    </td>
                    <td className="py-3 px-4 hidden md:table-cell text-gray-600 dark:text-gray-400">{p.owner_name || `#${p.owner}`}</td>
                    <td className="py-3 px-4 hidden md:table-cell text-gray-600 dark:text-gray-400 capitalize">{p.property_type?.replace('_', ' ')}</td>
                    <td className="py-3 px-4 hidden lg:table-cell text-gray-500 text-xs">{timeAgo(p.created_at)}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button onClick={() => handleApprove(p.id)}
                          className="text-xs bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg font-medium">
                          Approve
                        </button>
                        <button onClick={() => handleReject(p.id)}
                          className="text-xs bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1.5 rounded-lg font-medium">
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}