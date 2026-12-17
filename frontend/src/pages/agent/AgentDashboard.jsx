import { useEffect, useState } from 'react';
import { leadService } from '../../services/authService';
import Spinner from '../../components/common/Spinner';
import { analyticsService } from '../../services/authService';
import { UserGroupIcon, CalendarDaysIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';
import { LEAD_STATUSES } from '../../utils/constants';
import { timeAgo } from '../../utils/formatters';
import { Link } from 'react-router-dom';

function StatCard({ icon: Icon, label, value, color }) {
  const colors = { blue: 'text-blue-500', green: 'text-green-500', orange: 'text-orange-500', purple: 'text-purple-500' };
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
      <Icon className={`h-6 w-6 mb-2 ${colors[color] || colors.blue}`} />
      <p className="text-2xl font-bold text-gray-900 dark:text-white">{value ?? '—'}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
    </div>
  );
}

const STATUS_COLORS = {
  NEW: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  CONTACTED: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  QUALIFIED: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  SITE_VISIT_SCHEDULED: 'bg-orange-100 text-orange-700',
  SITE_VISIT_COMPLETED: 'bg-teal-100 text-teal-700',
  NEGOTIATION: 'bg-indigo-100 text-indigo-700',
  CLOSED: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  LOST: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function AgentDashboard() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [leadsRes, analyticsRes] = await Promise.all([
        leadService.list({ page_size: 20 }),
        analyticsService.agent().catch(() => ({ data: {} })),
      ]);
      setLeads(leadsRes.data.results || []);
      setAnalytics(analyticsRes.data);
    } catch {
      setLeads([]);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (lead, newStatus) => {
    try {
      setUpdatingId(lead.id);
      await leadService.update(lead.id, { status: newStatus });
      setLeads((prev) =>
        prev.map((l) => (l.id === lead.id ? { ...l, status: newStatus } : l))
      );
    } catch {
      // silent
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <Spinner className="py-16" />;

  const newLeads = leads.filter((l) => l.status === 'NEW').length;
  const closedLeads = leads.filter((l) => l.status === 'CLOSED').length;
  const visitLeads = leads.filter((l) => l.status === 'SITE_VISIT_SCHEDULED').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Agent Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your leads and client pipeline</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={UserGroupIcon} label="Total Leads" value={leads.length} color="blue" />
        <StatCard icon={UserGroupIcon} label="New Leads" value={newLeads} color="orange" />
        <StatCard icon={CalendarDaysIcon} label="Visits Scheduled" value={visitLeads} color="purple" />
        <StatCard icon={CheckCircleIcon} label="Closed Deals" value={closedLeads} color="green" />
      </div>

      {/* Lead pipeline */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Lead Pipeline</h2>
          <Link to="/agent/leads" className="text-sm text-brand-500 hover:text-brand-600 font-medium">
            View all →
          </Link>
        </div>

        {leads.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
            <UserGroupIcon className="h-12 w-12 mx-auto text-gray-300 dark:text-gray-600 mb-3" />
            <p className="text-gray-500 dark:text-gray-400">No leads yet. They'll appear here when buyers enquire.</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-700">
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Client</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Property</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Source</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase hidden lg:table-cell">Added</th>
                    <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Update</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {leads.slice(0, 10).map((lead) => (
                    <tr key={lead.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                      <td className="py-3 px-4">
                        <p className="font-medium text-gray-900 dark:text-white">
                          {lead.buyer_name || `Client #${lead.buyer}`}
                        </p>
                        <p className="text-xs text-gray-500">{lead.buyer_email || '—'}</p>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        <p className="text-gray-700 dark:text-gray-300 truncate max-w-[160px]">
                          {lead.property_title || `Property #${lead.property}`}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[lead.status] || 'bg-gray-100 text-gray-600'}`}>
                          {lead.status?.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell text-gray-500 dark:text-gray-400 capitalize">
                        {lead.source?.toLowerCase()}
                      </td>
                      <td className="py-3 px-4 hidden lg:table-cell text-gray-500 text-xs">
                        {timeAgo(lead.created_at)}
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={lead.status}
                          onChange={(e) => handleStatusChange(lead, e.target.value)}
                          disabled={updatingId === lead.id}
                          className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg px-2 py-1.5 border-0 outline-none"
                        >
                          {LEAD_STATUSES.map(({ value, label }) => (
                            <option key={value} value={value}>{label}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}