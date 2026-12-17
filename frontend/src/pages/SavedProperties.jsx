import { useEffect, useState } from 'react';
import { favoriteService } from '../services/authService';
import PropertyCard from '../components/property/PropertyCard';
import Spinner from '../components/common/Spinner';
import { HeartIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

export default function SavedProperties() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchFavorites(); }, []);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      const res = await favoriteService.list();
      const items = res.data.results || res.data || [];
      // favorites contains property_detail or just property ID
      setFavorites(items.filter(f => f.property_detail));
    } catch { setFavorites([]); } finally { setLoading(false); }
  };

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <HeartIcon className="h-6 w-6 text-red-500" />
          Saved Properties
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">{favorites.length} saved propert{favorites.length === 1 ? 'y' : 'ies'}</p>
      </div>
      {favorites.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <HeartIcon className="h-16 w-16 mx-auto mb-4 opacity-30" />
          <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-2">No saved properties yet</h3>
          <p className="text-sm mb-6">Browse properties and click the heart icon to save them here.</p>
          <Link to="/search" className="inline-block bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-3 rounded-xl">
            Browse Properties
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map(fav => (
            <PropertyCard key={fav.id} property={fav.property_detail} />
          ))}
        </div>
      )}
    </div>
  );
}