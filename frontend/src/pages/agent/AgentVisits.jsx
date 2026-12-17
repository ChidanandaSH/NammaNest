import { useEffect, useState } from 'react';
import { visitService } from '../../services/authService';
import { formatDate } from '../../utils/formatters';
import Spinner from '../../components/common/Spinner';
import toast from 'react-hot-toast';

const STATUS_COLORS = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  CONFIRMED: 'bg-green-100 text-green-700',
  COMPLETED: 'bg-blue-100 text-blue-700',
  CANCELLED: 'bg-red-100 text-red-700',
  RESCHEDULED: 'bg-orange-100 text-orange-700',
};

export default function AgentVisits() {
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchVisits(); }, []);

  const fetchVisits = async () => {
    try {
      setLoading(true);
      const res = await visitService.list();
      setVisits(res.data.results || []);
    } catch { setVisits([]); } finally { setLoading(false); }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await visitService.update(id, { status });
      setVisits(prev => prev.map(v => v.id === id ? { ...v, status } : v));
      toast.success('Visit status updated');
    } catch { toast.error('Failed to update'); }
  };

  if (loading) return <Spinner className="py-16" />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Site Visits</h1>
      {visits.length === 0 ? (
        <div className="text-center py-16 text-gray-400">No site visits scheduled yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visits.map(visit => (
            <div key={visit.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{visit.property_title || `Property #${visit.property}`}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{visit.user_name || `Client #${visit.user}`}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[visit.status] || 'bg-gray-100 text-gray-600'}`}>{visit.status}</span>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <p>📅 {formatDate(visit.preferred_date)}</p>
                <p>🕐 {visit.preferred_time}</p>
              </div>
              {visit.notes && <p className="text-xs text-gray-500 italic">"{visit.notes}"</p>}
              <select value={visit.status} onChange={(e) => handleStatusChange(visit.id, e.target.value)}
                className="w-full text-xs bg-gray-100 dark:bg-gray-700 rounded-lg px-3 py-2 border-0 outline-none text-gray-800 dark:text-gray-200">
                {['PENDING', 'CONFIRMED', 'RESCHEDULED', 'COMPLETED', 'CANCELLED'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}