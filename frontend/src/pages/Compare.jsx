import { useCompare } from '../context/CompareContext';
import { Link } from 'react-router-dom';
import { formatPrice, formatArea, formatPricePerSqft, bhkLabel } from '../utils/formatters';
import { XMarkIcon, ArrowsRightLeftIcon } from '@heroicons/react/24/outline';

const ROWS = [
  { label: 'Listing Type', key: (p) => p.listing_type },
  { label: 'Property Type', key: (p) => p.property_type?.replace('_', ' ') },
  { label: 'Price', key: (p) => formatPrice(p.listing_type === 'RENT' ? p.monthly_rent : p.price, p.listing_type) },
  { label: 'BHK', key: (p) => bhkLabel(p.bedrooms) },
  { label: 'Bathrooms', key: (p) => p.bathrooms },
  { label: 'Area', key: (p) => formatArea(p.area_sqft) },
  { label: 'Price/sq.ft', key: (p) => formatPricePerSqft(p.listing_type === 'RENT' ? p.monthly_rent : p.price, p.area_sqft) || '—' },
  { label: 'Furnishing', key: (p) => p.furnishing?.replace('_', ' ') },
  { label: 'Floor', key: (p) => p.floor_number > 0 ? `${p.floor_number} / ${p.total_floors}` : '—' },
  { label: 'Parking', key: (p) => p.parking ? `Yes (${p.parking_count || 1})` : 'No' },
  { label: 'Gated Community', key: (p) => p.gated_community ? '✓ Yes' : '✗ No' },
  { label: 'Power Backup', key: (p) => p.power_backup ? '✓ Yes' : '✗ No' },
  { label: 'Pet Friendly', key: (p) => p.pet_friendly ? '✓ Yes' : '✗ No' },
  { label: 'Locality', key: (p) => p.locality_name || p.locality?.name },
  { label: 'Verified', key: (p) => p.verification_status === 'VERIFIED' ? '✓ Verified' : 'Not Verified' },
];

export default function Compare() {
  const { compareList, removeFromCompare, clearCompare } = useCompare();

  if (compareList.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <ArrowsRightLeftIcon className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Compare Properties</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          Add up to 3 properties from search results to compare them side by side.
        </p>
        <Link to="/search" className="inline-block bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-3 rounded-xl">
          Browse Properties
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Comparing {compareList.length} Properties</h1>
        <div className="flex gap-3">
          <button onClick={clearCompare} className="text-sm text-red-500 hover:text-red-600 font-medium">
            Clear all
          </button>
          <Link to="/search" className="text-sm bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-xl font-medium">
            + Add more
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          {/* Property headers */}
          <thead>
            <tr>
              <th className="w-36 py-3 px-4 text-left text-xs font-semibold text-gray-400 uppercase">Feature</th>
              {compareList.map((p) => {
                const primaryImg = p.images?.find(i => i.is_primary) || p.images?.[0];
                return (
                  <th key={p.id} className="py-3 px-4 text-left min-w-[220px]">
                    <div className="relative">
                      <button
                        onClick={() => removeFromCompare(p.id)}
                        className="absolute -top-1 -right-1 p-0.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-500 hover:bg-red-200"
                      >
                        <XMarkIcon className="h-3.5 w-3.5" />
                      </button>
                      {primaryImg ? (
                        <img src={primaryImg.image} alt={p.title} className="w-full h-28 object-cover rounded-xl mb-2" />
                      ) : (
                        <div className="w-full h-28 bg-gradient-to-br from-brand-50 to-orange-100 dark:from-gray-700 dark:to-gray-600 rounded-xl mb-2" />
                      )}
                      <Link to={`/property/${p.id}`} className="font-semibold text-gray-900 dark:text-white hover:text-brand-600 transition-colors block leading-tight">
                        {p.title}
                      </Link>
                      <p className="text-xs text-gray-500 mt-0.5">{p.locality_name || p.locality?.name}, Bengaluru</p>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          {/* Comparison rows */}
          <tbody>
            {ROWS.map(({ label, key }, idx) => (
              <tr key={label} className={idx % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/50' : 'bg-white dark:bg-gray-800'}>
                <td className="py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">{label}</td>
                {compareList.map((p) => (
                  <td key={p.id} className="py-3 px-4 font-medium text-gray-900 dark:text-white">
                    {key(p) ?? '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>

          {/* Action row */}
          <tfoot>
            <tr>
              <td className="py-4 px-4"></td>
              {compareList.map((p) => (
                <td key={p.id} className="py-4 px-4">
                  <Link
                    to={`/property/${p.id}`}
                    className="block text-center bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors"
                  >
                    View Details →
                  </Link>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}