import { useEffect, useState } from 'react';
import { adminService } from '../../services/authService';
import Spinner from '../../components/common/Spinner';
import { Link } from 'react-router-dom';
import { formatPrice, timeAgo } from '../../utils/formatters';
import toast from 'react-hot-toast';

const STATUS_COLORS = {
  ACTIVE: 'bg-green-100 text-green-700', DRAFT: 'bg-gray-100 text-gray-700',
  PENDING_REVIEW: 'bg-yellow-100 text-yellow-700', INACTIVE: 'bg-orange-100 text-orange-700',
  REJECTED: 'bg-red-100 text-red-700', RENTED: 'bg-blue-100 text-blue-700', SOLD: 'bg-purple-100 text-purple-700',
};

export default function AdminProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => { fetchProperties(); }, [statusFilter]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const params = { page_size: 50 };
      if (statusFilter) params.status = statusFilter;
      const res = await adminService.properties(params);
      setProperties(res.data.results || []);
    } catch { setProperties([]); } finally { setLoading(false); }
  };

  const handleApprove = async (id) => {
    await adminService.approveProperty(id);
    fetchProperties();
    toast.success('Property approved');
  };

  if (loading) return <Spinner className="py-16" />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">All Properties</h1>
      <div className="flex flex-wrap gap-2">
        {['', 'ACTIVE', 'PENDING_REVIEW', 'DRAFT', 'INACTIVE', 'REJECTED', 'RENTED', 'SOLD'].map(s => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className={`text-xs px-3 py-1.5 rounded-full font-medium ${statusFilter === s ? 'bg-brand-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
            {s || 'All'}
          </button>
        ))}
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Property</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Owner</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Price</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase hidden lg:table-cell">Listed</th>
                <th className="py-3 px-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {properties.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                  <td className="py-3 px-4">
                    <Link to={`/property/${p.id}`} target="_blank" className="font-medium text-gray-900 dark:text-white hover:text-brand-600 block truncate max-w-[200px]">{p.title}</Link>
                    <p className="text-xs text-gray-500">{p.locality_name || p.locality?.name}</p>
                  </td>
                  <td className="py-3 px-4 hidden md:table-cell text-gray-600 dark:text-gray-400">{p.owner_name || `#${p.owner}`}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[p.status] || 'bg-gray-100 text-gray-600'}`}>{p.status?.replace('_', ' ')}</span>
                  </td>
                  <td className="py-3 px-4 hidden md:table-cell font-medium text-gray-900 dark:text-white">
                    {formatPrice(p.listing_type === 'RENT' ? p.monthly_rent : p.price, p.listing_type)}
                  </td>
                  <td className="py-3 px-4 hidden lg:table-cell text-gray-500 text-xs">{timeAgo(p.created_at)}</td>
                  <td className="py-3 px-4">
                    {p.status === 'PENDING_REVIEW' && (
                      <button onClick={() => handleApprove(p.id)} className="text-xs bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg">
                        Approve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}