import { useEffect, useState } from 'react';
import { reportService } from '../../services/authService';
import Spinner from '../../components/common/Spinner';
import { timeAgo } from '../../utils/formatters';
import { FlagIcon } from '@heroicons/react/24/outline';

export default function AdminReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportService.list && reportService.list().then(r => { setReports(r.data.results || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <Spinner className="py-16" />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
        <FlagIcon className="h-6 w-6 text-red-500" /> Property Reports
      </h1>
      {reports.length === 0 ? (
        <div className="text-center py-16 text-gray-400">No reports filed. The platform is clean!</div>
      ) : (
        <div className="space-y-3">
          {reports.map(r => (
            <div key={r.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-red-600 bg-red-50 dark:bg-red-900/20 px-2 py-0.5 rounded-full">{r.reason?.replace('_', ' ')}</span>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">{r.description || '(No description)'}</p>
                  <p className="text-xs text-gray-500 mt-1">Property #{r.property} · {timeAgo(r.created_at)}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${r.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{r.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}