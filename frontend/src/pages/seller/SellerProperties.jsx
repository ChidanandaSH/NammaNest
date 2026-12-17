import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { propertyService } from '../../services/propertyService';
import Spinner from '../../components/common/Spinner';
import { formatPrice, formatArea, timeAgo } from '../../utils/formatters';
import { PlusCircleIcon, PencilSquareIcon, TrashIcon, PauseIcon, PlayIcon, EyeIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const STATUS_COLORS = {
  ACTIVE: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  DRAFT: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400',
  PENDING_REVIEW: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  INACTIVE: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  REJECTED: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  RENTED: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  SOLD: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
};

export default function SellerProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const res = await propertyService.list({ my_properties: true, page_size: 50 });
      setProperties(res.data.results || []);
    } catch {
      toast.error('Failed to load properties');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      setDeleting(id);
      await propertyService.delete(id);
      setProperties((prev) => prev.filter((p) => p.id !== id));
      toast.success('Property deleted');
    } catch {
      toast.error('Failed to delete property');
    } finally {
      setDeleting(null);
    }
  };

  const handleToggleStatus = async (property) => {
    const newStatus = property.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    try {
      await propertyService.update(property.id, { status: newStatus });
      setProperties((prev) =>
        prev.map((p) => (p.id === property.id ? { ...p, status: newStatus } : p))
      );
      toast.success(`Property ${newStatus === 'ACTIVE' ? 'activated' : 'paused'}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const filtered = filter
    ? properties.filter((p) => p.status === filter)
    : properties;

  if (loading) return <Spinner className="py-16" />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Properties</h1>
        <Link
          to="/seller/create"
          className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-4 py-2.5 rounded-xl text-sm"
        >
          <PlusCircleIcon className="h-4 w-4" />
          Add Property
        </Link>
      </div>

      {/* Filter by status */}
      <div className="flex flex-wrap gap-2">
        {['', 'ACTIVE', 'DRAFT', 'PENDING_REVIEW', 'INACTIVE', 'RENTED', 'SOLD'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
              filter === s
                ? 'bg-brand-500 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200'
            }`}
          >
            {s || 'All'} {s ? `(${properties.filter(p => p.status === s).length})` : `(${properties.length})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400">
            {filter ? `No ${filter.toLowerCase()} properties.` : 'No properties listed yet.'}
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Property</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase hidden md:table-cell">Type</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Price</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase hidden md:table-cell">Views</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase hidden lg:table-cell">Listed</th>
                  <th className="py-3 px-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filtered.map((p) => {
                  const primaryImg = p.images?.find(i => i.is_primary) || p.images?.[0];
                  const price = p.listing_type === 'RENT' ? p.monthly_rent : p.price;
                  return (
                    <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          {primaryImg ? (
                            <img src={primaryImg.image} alt="" className="h-10 w-14 object-cover rounded-lg flex-shrink-0" />
                          ) : (
                            <div className="h-10 w-14 bg-gray-100 dark:bg-gray-700 rounded-lg flex-shrink-0" />
                          )}
                          <div className="overflow-hidden">
                            <p className="font-medium text-gray-900 dark:text-white truncate max-w-[180px]">{p.title}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                              {p.locality_name || p.locality?.name}, Bengaluru
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        <span className="text-gray-600 dark:text-gray-400">
                          {p.property_type?.replace('_', ' ')}
                          {p.bedrooms > 0 && ` · ${p.bedrooms} BHK`}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-semibold text-gray-900 dark:text-white">
                        {formatPrice(price, p.listing_type)}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[p.status] || STATUS_COLORS.DRAFT}`}>
                          {p.status?.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell text-gray-500 dark:text-gray-400">
                        {p.views_count?.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 hidden lg:table-cell text-gray-500 dark:text-gray-400 text-xs">
                        {timeAgo(p.created_at)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          <Link
                            to={`/property/${p.id}`}
                            target="_blank"
                            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500"
                            title="View listing"
                          >
                            <EyeIcon className="h-4 w-4" />
                          </Link>
                          <Link
                            to={`/seller/edit/${p.id}`}
                            className="p-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-500"
                            title="Edit"
                          >
                            <PencilSquareIcon className="h-4 w-4" />
                          </Link>
                          <button
                            onClick={() => handleToggleStatus(p)}
                            className={`p-1.5 rounded-lg transition-colors ${
                              p.status === 'ACTIVE'
                                ? 'hover:bg-orange-50 dark:hover:bg-orange-900/20 text-orange-500'
                                : 'hover:bg-green-50 dark:hover:bg-green-900/20 text-green-500'
                            }`}
                            title={p.status === 'ACTIVE' ? 'Pause' : 'Activate'}
                          >
                            {p.status === 'ACTIVE' ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="h-4 w-4" />}
                          </button>
                          <button
                            onClick={() => handleDelete(p.id, p.title)}
                            disabled={deleting === p.id}
                            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 disabled:opacity-40"
                            title="Delete"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}