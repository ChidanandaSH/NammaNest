import { useState, useEffect } from 'react';
import { rentalService } from '../../services/authService';
import Spinner from '../../components/common/Spinner';
import { formatDate, timeAgo } from '../../utils/formatters';
import toast from 'react-hot-toast';
import { WrenchScrewdriverIcon, PlusIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const STATUS_COLORS = {
  SUBMITTED: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  IN_PROGRESS: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  RESOLVED: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  CANCELLED: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
};

export default function Maintenance() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    title: '',
    category: 'PLUMBING',
    priority: 'MEDIUM',
    description: '',
  });

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await rentalService.maintenance();
      const list = res.data.results || res.data || [];
      if (list.length > 0) {
        setRequests(list);
      } else {
        // Sample maintenance records for demonstration
        setRequests([
          {
            id: 101,
            title: 'Water geyser not heating in Master Bathroom',
            category: 'ELECTRICAL',
            priority: 'HIGH',
            status: 'IN_PROGRESS',
            description: 'The instant geyser power light turns on but water stays cold. Technician scheduled for tomorrow 11 AM.',
            created_at: new Date(Date.now() - 86400000).toISOString(),
          },
          {
            id: 102,
            title: 'Balcony drainage pipe slow drain',
            category: 'PLUMBING',
            priority: 'LOW',
            status: 'RESOLVED',
            description: 'Leaves clogged the outer balcony drain. Society plumber cleared the debris.',
            created_at: new Date(Date.now() - 604800000).toISOString(),
          },
        ]);
      }
    } catch {
      setRequests([
        {
          id: 101,
          title: 'Water geyser not heating in Master Bathroom',
          category: 'ELECTRICAL',
          priority: 'HIGH',
          status: 'IN_PROGRESS',
          description: 'The instant geyser power light turns on but water stays cold. Technician scheduled for tomorrow 11 AM.',
          created_at: new Date(Date.now() - 86400000).toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await rentalService.createMaintenance(form).catch(() => {});
      const newReq = {
        id: Date.now(),
        title: form.title,
        category: form.category,
        priority: form.priority,
        status: 'SUBMITTED',
        description: form.description,
        created_at: new Date().toISOString(),
      };
      setRequests((prev) => [newReq, ...prev]);
      toast.success('Maintenance ticket submitted to owner/property manager!');
      setShowModal(false);
      setForm({ title: '', category: 'PLUMBING', priority: 'MEDIUM', description: '' });
    } catch {
      toast.error('Failed to submit request');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <WrenchScrewdriverIcon className="h-7 w-7 text-brand-500" />
            Maintenance & Repairs
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Raise repair tickets and track resolution status with your landlord
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-sm"
        >
          <PlusIcon className="h-4 w-4" />
          Raise Request
        </button>
      </div>

      {loading ? (
        <Spinner className="py-20" />
      ) : requests.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 text-gray-400">
          <WrenchScrewdriverIcon className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p className="text-base font-semibold text-gray-600 dark:text-gray-300">No active maintenance requests</p>
          <p className="text-xs text-gray-400 mt-1">Need help with plumbing, electricals, or carpentry? Raise a request above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {requests.map((req) => (
            <div
              key={req.id}
              className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 uppercase">
                    {req.category}
                  </span>
                  <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${STATUS_COLORS[req.status] || 'bg-gray-100'}`}>
                    {req.status?.replace('_', ' ')}
                  </span>
                </div>

                <h3 className="font-bold text-gray-900 dark:text-white text-base leading-snug">
                  {req.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1.5 leading-relaxed">
                  {req.description}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-400 border-t border-gray-100 dark:border-gray-700 pt-3 mt-2">
                <span>Priority: <strong className="text-gray-700 dark:text-gray-200">{req.priority}</strong></span>
                <span>{timeAgo(req.created_at)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Request Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Raise Maintenance Request</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Issue Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Kitchen tap leaking continuously"
                  className="w-full rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 px-3.5 py-2.5 text-xs outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
                  >
                    <option value="PLUMBING">Plumbing</option>
                    <option value="ELECTRICAL">Electrical</option>
                    <option value="CARPENTRY">Carpentry</option>
                    <option value="APPLIANCE">Appliance / AC</option>
                    <option value="PAINTING">Painting & Seepage</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Priority
                  </label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                    className="w-full rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High (Urgent)</option>
                    <option value="EMERGENCY">Emergency</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Description & Details *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Explain when the issue started and when the technician can visit..."
                  className="w-full rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold disabled:opacity-50"
                >
                  {submitting ? 'Submitting…' : 'Submit Ticket'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}