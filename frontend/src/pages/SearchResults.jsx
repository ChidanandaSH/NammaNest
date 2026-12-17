import { useState, useEffect, useCallback, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { AdjustmentsHorizontalIcon, MapIcon, ListBulletIcon, XMarkIcon, FunnelIcon } from '@heroicons/react/24/outline';
import { propertyService } from '../services/propertyService';
import { localityService } from '../services/authService';
import PropertyCard from '../components/property/PropertyCard';
import PropertyMap from '../components/map/PropertyMap';
import Spinner from '../components/common/Spinner';
import { PROPERTY_TYPES, BHK_OPTIONS, FURNISHING_TYPES, SORT_OPTIONS } from '../utils/constants';
import { useDebounce } from '../hooks/useDebounce';

function FilterPanel({ filters, localities, onChange, onClear, mobile, onClose }) {
  return (
    <div className={`${mobile ? 'p-4' : 'p-5'} space-y-5 ${mobile ? '' : 'bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700'}`}>
      {mobile && (
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-gray-900 dark:text-white">Filters</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
            <XMarkIcon className="h-5 w-5 text-gray-500" />
          </button>
        </div>
      )}

      {/* Listing type */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
          Type
        </label>
        <div className="flex gap-2">
          {[{ value: '', label: 'All' }, { value: 'RENT', label: 'Rent' }, { value: 'SALE', label: 'Buy' }].map(({ value, label }) => (
            <button
              key={value}
              onClick={() => onChange('listing_type', value)}
              className={`flex-1 py-1.5 text-sm rounded-lg font-medium transition-colors ${
                filters.listing_type === value
                  ? 'bg-brand-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Locality */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
          Locality
        </label>
        <select
          value={filters.locality || ''}
          onChange={(e) => onChange('locality', e.target.value)}
          className="w-full rounded-lg bg-gray-100 dark:bg-gray-700 text-sm text-gray-800 dark:text-gray-200 px-3 py-2 border-0 outline-none focus:ring-2 focus:ring-brand-500"
        >
          <option value="">Any Locality</option>
          {localities.map((l) => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>
      </div>

      {/* Property type */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
          Property Type
        </label>
        <div className="flex flex-wrap gap-1.5">
          {PROPERTY_TYPES.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => onChange('property_type', filters.property_type === value ? '' : value)}
              className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                filters.property_type === value
                  ? 'bg-brand-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* BHK */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
          BHK
        </label>
        <div className="flex gap-1.5">
          {BHK_OPTIONS.map((b) => (
            <button
              key={b}
              onClick={() => onChange('bedrooms', filters.bedrooms === String(b) ? '' : String(b))}
              className={`flex-1 py-1.5 text-sm rounded-lg font-medium transition-colors ${
                filters.bedrooms === String(b)
                  ? 'bg-brand-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
          {filters.listing_type === 'RENT' ? 'Monthly Rent (₹)' : 'Price (₹)'}
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.min_price || ''}
            onChange={(e) => onChange('min_price', e.target.value)}
            className="flex-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-sm px-3 py-2 border-0 outline-none focus:ring-2 focus:ring-brand-500 text-gray-800 dark:text-gray-200"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.max_price || ''}
            onChange={(e) => onChange('max_price', e.target.value)}
            className="flex-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-sm px-3 py-2 border-0 outline-none focus:ring-2 focus:ring-brand-500 text-gray-800 dark:text-gray-200"
          />
        </div>
      </div>

      {/* Furnishing */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
          Furnishing
        </label>
        <div className="space-y-1">
          {FURNISHING_TYPES.map(({ value, label }) => (
            <label key={value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.furnishing === value}
                onChange={() => onChange('furnishing', filters.furnishing === value ? '' : value)}
                className="rounded accent-brand-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Clear */}
      <button
        onClick={onClear}
        className="w-full text-sm text-brand-600 dark:text-brand-400 hover:underline py-1"
      >
        Clear All Filters
      </button>
    </div>
  );
}

function useProperties(filters, debouncedSearch) {
  const [properties, setProperties] = useState([]);
  const [mapProperties, setMapProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ count: 0, next: null, previous: null, page: 1 });

  const buildParams = useCallback((f, page = 1) => {
    const params = { status: 'ACTIVE', page };
    if (f.listing_type) params.listing_type = f.listing_type;
    if (f.locality) params.locality = f.locality;
    if (f.property_type) params.property_type = f.property_type;
    if (f.bedrooms) params.bedrooms = f.bedrooms;
    if (f.furnishing) params.furnishing = f.furnishing;
    if (f.ordering) params.ordering = f.ordering;
    if (f.min_price) {
      if (f.listing_type === 'RENT') params.min_monthly_rent = f.min_price;
      else params.min_price = f.min_price;
    }
    if (f.max_price) {
      if (f.listing_type === 'RENT') params.max_monthly_rent = f.max_price;
      else params.max_price = f.max_price;
    }
    if (f.is_featured) params.is_featured = true;
    if (debouncedSearch) params.locality_name = debouncedSearch;
    return params;
  }, [debouncedSearch]);

  const fetch = useCallback(async (f, page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const params = buildParams(f, page);
      const res = await propertyService.list(params);
      const data = res.data;
      setProperties(data.results || []);
      setPagination({ count: data.count || 0, next: data.next, previous: data.previous, page });
      setMapProperties(data.results || []);
    } catch (err) {
      setError('Failed to load properties. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [buildParams]);

  return { properties, mapProperties, loading, error, pagination, fetch, setMapProperties };
}

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'map'
  const [showFilters, setShowFilters] = useState(false);
  const [localities, setLocalities] = useState([]);
  const [localitySearch, setLocalitySearch] = useState(searchParams.get('locality_name') || '');
  const debouncedSearch = useDebounce(localitySearch, 400);

  const [filters, setFilters] = useState({
    listing_type: searchParams.get('listing_type') || '',
    locality: searchParams.get('locality') || '',
    property_type: searchParams.get('property_type') || '',
    bedrooms: searchParams.get('bedrooms') || '',
    furnishing: searchParams.get('furnishing') || '',
    min_price: searchParams.get('min_price') || '',
    max_price: searchParams.get('max_price') || '',
    ordering: searchParams.get('ordering') || '-created_at',
    is_featured: searchParams.get('is_featured') || '',
  });

  const { properties, mapProperties, loading, error, pagination, fetch } = useProperties(filters, debouncedSearch);

  // Fetch on filter/search change
  useEffect(() => {
    fetch(filters, 1);
  }, [filters, debouncedSearch]);

  // Fetch localities for filter
  useEffect(() => {
    localityService.list().then((res) => setLocalities(res.data.results || res.data || [])).catch(() => {});
  }, []);

  const handleFilterChange = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleClearFilters = () => {
    setFilters({
      listing_type: '', locality: '', property_type: '', bedrooms: '',
      furnishing: '', min_price: '', max_price: '', ordering: '-created_at', is_featured: '',
    });
    setLocalitySearch('');
  };

  const handlePageChange = (page) => {
    fetch(filters, page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeFilterCount = Object.entries(filters).filter(
    ([k, v]) => v && k !== 'ordering'
  ).length + (localitySearch ? 1 : 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Top search bar */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          {/* Search input */}
          <div className="flex-grow flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-xl px-4 py-2">
            <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={localitySearch}
              onChange={(e) => setLocalitySearch(e.target.value)}
              placeholder="Search locality..."
              className="flex-grow bg-transparent text-sm outline-none text-gray-800 dark:text-gray-200 placeholder-gray-400"
            />
            {localitySearch && (
              <button onClick={() => setLocalitySearch('')}>
                <XMarkIcon className="h-4 w-4 text-gray-400" />
              </button>
            )}
          </div>

          {/* Sort */}
          <select
            value={filters.ordering}
            onChange={(e) => handleFilterChange('ordering', e.target.value)}
            className="hidden sm:block bg-gray-100 dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 rounded-xl px-3 py-2 border-0 outline-none"
          >
            {SORT_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>

          {/* Filter toggle (mobile) */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 px-3 py-2 rounded-xl"
          >
            <FunnelIcon className="h-4 w-4" />
            Filters
            {activeFilterCount > 0 && (
              <span className="bg-brand-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* List/Map toggle (mobile) */}
          <div className="flex md:hidden rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-brand-500 text-white' : 'bg-white dark:bg-gray-800 text-gray-500'}`}
            >
              <ListBulletIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`p-2 transition-colors ${viewMode === 'map' ? 'bg-brand-500 text-white' : 'bg-white dark:bg-gray-800 text-gray-500'}`}
            >
              <MapIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showFilters && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <div className="relative ml-auto w-80 h-full bg-white dark:bg-gray-900 overflow-y-auto shadow-xl">
            <FilterPanel
              filters={filters}
              localities={localities}
              onChange={handleFilterChange}
              onClear={handleClearFilters}
              mobile
              onClose={() => setShowFilters(false)}
            />
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        {/* Desktop: 3-column layout */}
        <div className="hidden md:grid md:grid-cols-[280px_1fr_1fr] gap-0 h-[calc(100vh-120px)]">
          {/* Filter sidebar */}
          <div className="overflow-y-auto p-4 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
            <FilterPanel
              filters={filters}
              localities={localities}
              onChange={handleFilterChange}
              onClear={handleClearFilters}
            />
          </div>

          {/* Property list */}
          <div className="overflow-y-auto p-4 bg-gray-50 dark:bg-gray-950">
            <ResultsHeader count={pagination.count} loading={loading} />
            <PropertyList
              properties={properties}
              loading={loading}
              error={error}
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          </div>

          {/* Map */}
          <div className="relative">
            <PropertyMap
              properties={mapProperties}
              onBoundsChange={(bounds) => {
                // Could trigger bounds search here
              }}
            />
          </div>
        </div>

        {/* Mobile: List or Map */}
        <div className="md:hidden">
          {viewMode === 'map' ? (
            <div className="h-[calc(100vh-130px)]">
              <PropertyMap properties={mapProperties} />
            </div>
          ) : (
            <div className="p-4">
              <ResultsHeader count={pagination.count} loading={loading} />
              <PropertyList
                properties={properties}
                loading={loading}
                error={error}
                pagination={pagination}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ResultsHeader({ count, loading }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <p className="text-sm text-gray-600 dark:text-gray-400">
        {loading ? 'Searching…' : `${count.toLocaleString()} propert${count === 1 ? 'y' : 'ies'} found`}
      </p>
    </div>
  );
}

function PropertyList({ properties, loading, error, pagination, onPageChange }) {
  if (loading) return <Spinner className="py-16" />;

  if (error) {
    return (
      <div className="text-center py-16 text-red-500">
        <p>{error}</p>
      </div>
    );
  }

  if (!properties.length) {
    return (
      <div className="text-center py-16 text-gray-400 dark:text-gray-500">
        <svg className="h-16 w-16 mx-auto mb-4 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        </svg>
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">No properties found</h3>
        <p className="text-sm">Try adjusting your filters or searching a different area.</p>
      </div>
    );
  }

  const totalPages = Math.ceil(pagination.count / 20);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {properties.map((p) => (
          <PropertyCard key={p.id} property={p} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                pagination.page === page
                  ? 'bg-brand-500 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </>
  );
}