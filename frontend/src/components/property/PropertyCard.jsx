import { Link, useNavigate } from 'react-router-dom';
import { HeartIcon, ArrowsRightLeftIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { useFavorites } from '../../context/FavoritesContext';
import { useCompare } from '../../context/CompareContext';
import { useAuth } from '../../context/AuthContext';
import { formatPrice, formatArea, formatPricePerSqft, bhkLabel } from '../../utils/formatters';
import toast from 'react-hot-toast';

function BadgeVerified() {
  return (
    <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">
      <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
      Verified
    </span>
  );
}

function BadgeFeatured() {
  return (
    <span className="inline-flex items-center bg-brand-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
      ★ Featured
    </span>
  );
}

export default function PropertyCard({ property, compact = false }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addToCompare, isInCompare } = useCompare();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const primaryImage = property.images?.find((img) => img.is_primary) || property.images?.[0];
  const imageUrl = primaryImage?.image || property.primary_image || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80';

  const price = property.listing_type === 'RENT' ? property.monthly_rent : property.price;
  const ppsf = formatPricePerSqft(price, property.area_sqft);

  const handleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      toast.error('Please login to save properties');
      navigate('/login');
      return;
    }
    await toggleFavorite(property.id);
  };

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCompare(property);
  };

  const favorited = isFavorite(property.id);
  const inCompare = isInCompare(property.id);

  return (
    <article className="group bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 dark:border-gray-700 transition-all duration-200 overflow-hidden flex flex-col">
      {/* Image */}
      <Link to={`/property/${property.id}`} className="block relative overflow-hidden" style={{ aspectRatio: '16/10' }}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-brand-50 to-orange-100 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
            <svg className="h-12 w-12 text-brand-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            </svg>
          </div>
        )}

        {/* Badges overlay */}
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          {property.is_featured && <BadgeFeatured />}
          {property.verification_status === 'VERIFIED' && <BadgeVerified />}
        </div>

        {/* Listing type badge */}
        <div className="absolute top-2 right-2">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
            property.listing_type === 'RENT'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-900 text-white'
          }`}>
            {property.listing_type === 'RENT' ? 'Rent' : 'Sale'}
          </span>
        </div>

        {/* Favorite button */}
        <button
          onClick={handleFavorite}
          className="absolute bottom-2 right-2 p-1.5 rounded-full bg-white/90 dark:bg-gray-900/90 shadow hover:scale-110 transition-transform"
          aria-label={favorited ? 'Remove from saved' : 'Save property'}
        >
          {favorited ? (
            <HeartSolidIcon className="h-4 w-4 text-red-500" />
          ) : (
            <HeartIcon className="h-4 w-4 text-gray-500" />
          )}
        </button>
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <Link to={`/property/${property.id}`} className="block flex-grow">
          {/* Price */}
          <div className="flex items-baseline justify-between mb-1">
            <span className="text-lg font-bold text-gray-900 dark:text-white">
              {formatPrice(price, property.listing_type)}
            </span>
            {ppsf && (
              <span className="text-xs text-gray-400">{ppsf}</span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 line-clamp-1 mb-1">
            {property.title}
          </h3>

          {/* Location */}
          <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mb-2">
            <svg className="h-3 w-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            {property.locality_name || property.locality?.name || 'Bengaluru'}
          </p>

          {/* Specs */}
          {!compact && (
            <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-700 pt-2">
              {property.bedrooms > 0 && (
                <span className="flex items-center gap-0.5">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  {bhkLabel(property.bedrooms)}
                </span>
              )}
              {property.bathrooms > 0 && (
                <span>{property.bathrooms} Bath</span>
              )}
              {property.area_sqft && (
                <span>{formatArea(property.area_sqft)}</span>
              )}
            </div>
          )}
        </Link>

        {/* Actions */}
        {!compact && (
          <div className="flex gap-2 mt-3">
            <Link
              to={`/property/${property.id}`}
              className="flex-1 text-center text-xs font-medium bg-brand-500 hover:bg-brand-600 text-white py-2 rounded-lg transition-colors"
            >
              View Details
            </Link>
            <button
              onClick={handleCompare}
              className={`flex items-center gap-1 px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                inCompare
                  ? 'bg-brand-50 border-brand-300 text-brand-600 dark:bg-brand-900/20 dark:border-brand-700 dark:text-brand-400'
                  : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:border-brand-300 hover:text-brand-600'
              }`}
              title={inCompare ? 'Remove from compare' : 'Add to compare'}
            >
              <ArrowsRightLeftIcon className="h-3.5 w-3.5" />
              {inCompare ? '✓' : '+'}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}