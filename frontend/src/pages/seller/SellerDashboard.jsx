import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { analyticsService } from '../../services/authService';
import { propertyService } from '../../services/propertyService';
import PropertyCard from '../../components/property/PropertyCard';
import Spinner from '../../components/common/Spinner';
import { formatPrice, formatArea } from '../../utils/formatters';
import { Link } from 'react-router-dom';
import {
  BuildingOfficeIcon, EyeIcon, ChatBubbleLeftIcon, CalendarDaysIcon, PlusCircleIcon
} from '@heroicons/react/24/outline';

function StatCard({ icon: Icon, label, value, color }) {
  const colors = {
    blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
    green: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400',
    orange: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400',
    purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
  };
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
      <div className={`inline-flex p-2.5 rounded-xl mb-3 ${colors[color] || colors.blue}`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-2xl font-bold text-gray-900 dark:text-white">{value ?? '—'}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
    </div>
  );
}

export default function SellerDashboard() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [analyticsRes, propsRes] = await Promise.all([
        analyticsService.seller(),
        propertyService.list({ my_properties: true, page_size: 6 }),
      ]);
      setAnalytics(analyticsRes.data);
      setProperties(propsRes.data.results || []);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spinner className="py-16" />;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Welcome, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Here's your property overview</p>
        </div>
        <Link
          to="/seller/create"
          className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors"
        >
          <PlusCircleIcon className="h-5 w-5" />
          Add Property
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BuildingOfficeIcon} label="Total Properties" value={analytics?.total_properties} color="blue" />
        <StatCard icon={BuildingOfficeIcon} label="Active Listings" value={analytics?.active_properties} color="green" />
        <StatCard icon={EyeIcon} label="Total Views" value={analytics?.total_views?.toLocaleString()} color="orange" />
        <StatCard icon={ChatBubbleLeftIcon} label="Total Enquiries" value={analytics?.total_enquiries} color="purple" />
      </div>

      {/* My Properties */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">My Properties</h2>
          <Link to="/seller/properties" className="text-sm text-brand-500 hover:text-brand-600 font-medium">
            Manage all →
          </Link>
        </div>

        {properties.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
            <BuildingOfficeIcon className="h-12 w-12 mx-auto text-gray-300 dark:text-gray-600 mb-3" />
            <p className="text-gray-500 dark:text-gray-400 mb-4">You haven't listed any properties yet.</p>
            <Link
              to="/seller/create"
              className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
            >
              <PlusCircleIcon className="h-4 w-4" />
              List Your First Property
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {properties.map((p) => (
              <div key={p.id} className="relative">
                <PropertyCard property={p} />
                {/* Status badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    p.status === 'ACTIVE' ? 'bg-green-500 text-white' :
                    p.status === 'DRAFT' ? 'bg-gray-500 text-white' :
                    p.status === 'PENDING_REVIEW' ? 'bg-yellow-500 text-white' :
                    'bg-red-500 text-white'
                  }`}>
                    {p.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Tips */}
      {properties.length > 0 && analytics?.total_views === 0 && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-5">
          <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">💡 Tips to get more enquiries</h3>
          <ul className="text-sm text-blue-700 dark:text-blue-400 space-y-1">
            <li>• Add high-quality photos (at least 5 images)</li>
            <li>• Write a detailed description mentioning nearby amenities</li>
            <li>• Set a competitive price based on the locality</li>
            <li>• Enable the property location on the map</li>
          </ul>
        </div>
      )}
    </div>
  );
}