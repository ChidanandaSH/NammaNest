import { useEffect, useState } from 'react';
import { rentalService } from '../../services/authService';
import Spinner from '../../components/common/Spinner';
import { timeAgo } from '../../utils/formatters';
import { DocumentTextIcon } from '@heroicons/react/24/outline';

const STATUS_COLORS = {
  SUBMITTED: 'bg-blue-100 text-blue-700', UNDER_REVIEW: 'bg-yellow-100 text-yellow-700',
  APPROVED: 'bg-green-100 text-green-700', REJECTED: 'bg-red-100 text-red-700', WITHDRAWN: 'bg-gray-100 text-gray-700',
};

export default function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    rentalService.applications().then(r => { setApplications(r.data.results || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <Spinner className="py-16" />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
        <DocumentTextIcon className="h-6 w-6 text-brand-500" /> My Applications
      </h1>
      {applications.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <DocumentTextIcon className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p>No rental applications yet.</p>
          <a href="/search?listing_type=RENT" className="text-brand-500 hover:underline text-sm mt-2 inline-block">Browse rental properties →</a>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map(app => (
            <div key={app.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Property #{app.property}</p>
                <p className="text-sm text-gray-500 mt-0.5">{app.message || '(No message)'}</p>
                <p className="text-xs text-gray-400 mt-1">Applied {timeAgo(app.created_at)}</p>
              </div>
              <span className={`text-xs font-medium px-3 py-1 rounded-full ${STATUS_COLORS[app.status] || 'bg-gray-100 text-gray-600'}`}>{app.status}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}