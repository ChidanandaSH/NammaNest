import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MagnifyingGlassIcon, MapPinIcon, HomeModernIcon } from '@heroicons/react/24/outline';
import { localityService } from '../services/authService';
import { propertyService } from '../services/propertyService';
import PropertyCard from '../components/property/PropertyCard';
import Spinner from '../components/common/Spinner';

const LISTING_TABS = [
  { value: 'RENT', label: 'Rent' },
  { value: 'SALE', label: 'Buy' },
];

const BHK_OPTS = [1, 2, 3, 4, '4+'];

const POPULAR_LOCALITIES = [
  { name: 'Whitefield', desc: 'IT Hub · Premium', icon: '🏢', count: null },
  { name: 'Koramangala', desc: 'Trendy · Cafés', icon: '☕', count: null },
  { name: 'HSR Layout', desc: 'Startups · Calm', icon: '🌿', count: null },
  { name: 'Indiranagar', desc: 'Vibrant · Metro', icon: '🚇', count: null },
  { name: 'Electronic City', desc: 'Tech · Affordable', icon: '💻', count: null },
  { name: 'Bellandur', desc: 'Lakes · Growing', icon: '🌊', count: null },
  { name: 'Hebbal', desc: 'North · Airport', icon: '✈️', count: null },
  { name: 'Marathahalli', desc: 'Central · Busy', icon: '🛍️', count: null },
];

const HOW_IT_WORKS_BUYER = [
  { step: '01', title: 'Search', desc: 'Filter by locality, BHK, price, and property type.' },
  { step: '02', title: 'Explore', desc: 'View on map, see photos, compare properties side by side.' },
  { step: '03', title: 'Connect', desc: 'Contact owner/agent, schedule a site visit, apply.' },
];

const HOW_IT_WORKS_SELLER = [
  { step: '01', title: 'List', desc: 'Create your listing with photos and pin the location on the map.' },
  { step: '02', title: 'Manage', desc: 'Track views, enquiries, and site visits from your dashboard.' },
  { step: '03', title: 'Close', desc: 'Respond to leads, schedule visits, and close the deal.' },
];

export default function Home() {
  const navigate = useNavigate();
  const [listingType, setListingType] = useState('RENT');
  const [search, setSearch] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [featured, setFeatured] = useState([]);
  const [recent, setRecent] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [localities, setLocalities] = useState([]);

  useEffect(() => {
    fetchFeatured();
    fetchRecent();
    fetchLocalities();
  }, []);

  const fetchFeatured = async () => {
    try {
      const res = await propertyService.list({ is_featured: true, status: 'ACTIVE', page_size: 4 });
      setFeatured(res.data.results || []);
    } catch {
      setFeatured([]);
    } finally {
      setLoadingFeatured(false);
    }
  };

  const fetchRecent = async () => {
    try {
      const res = await propertyService.list({ status: 'ACTIVE', ordering: '-created_at', page_size: 4 });
      setRecent(res.data.results || []);
    } catch {
      setRecent([]);
    }
  };

  const fetchLocalities = async () => {
    try {
      const res = await localityService.list();
      setLocalities(res.data.results || res.data || []);
    } catch {
      setLocalities([]);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set('listing_type', listingType);
    if (search.trim()) params.set('locality_name', search.trim());
    if (bedrooms) params.set('bedrooms', bedrooms === '4+' ? '4' : bedrooms);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="min-h-screen">
      {/* ── HERO ── */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-brand-900 text-white overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-brand-400 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-600 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-brand-200 text-sm px-4 py-1.5 rounded-full mb-6">
              <MapPinIcon className="h-4 w-4" />
              Bengaluru's Trusted Real Estate Marketplace
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              Find Your Home in
              <span className="block text-brand-400">Namma Bengaluru</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Explore thousands of verified properties across Whitefield, Koramangala, HSR Layout, and more.
            </p>
          </div>

          {/* Search card */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-2">
              {/* Buy/Rent tabs */}
              <div className="flex rounded-xl bg-gray-100 dark:bg-gray-700 p-1 mb-3">
                {LISTING_TABS.map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => setListingType(value)}
                    className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                      listingType === value
                        ? 'bg-white dark:bg-gray-600 text-brand-600 dark:text-brand-400 shadow-sm'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2">
                {/* Location */}
                <div className="flex-grow flex items-center gap-2 bg-gray-50 dark:bg-gray-700 rounded-xl px-4 py-3">
                  <MapPinIcon className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search locality, e.g. Whitefield, HSR Layout…"
                    className="flex-grow bg-transparent text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 outline-none"
                    list="locality-suggestions"
                  />
                  <datalist id="locality-suggestions">
                    {localities.map((l) => (
                      <option key={l.id} value={l.name} />
                    ))}
                  </datalist>
                </div>

                {/* BHK */}
                <select
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="bg-gray-50 dark:bg-gray-700 text-sm text-gray-700 dark:text-gray-200 rounded-xl px-4 py-3 border-0 outline-none min-w-[120px]"
                >
                  <option value="">Any BHK</option>
                  {BHK_OPTS.map((b) => (
                    <option key={b} value={b}>{b} BHK</option>
                  ))}
                </select>

                <button
                  type="submit"
                  className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors flex items-center gap-2 justify-center"
                >
                  <MagnifyingGlassIcon className="h-5 w-5" />
                  Search
                </button>
              </form>
            </div>

            {/* Quick links */}
            <div className="flex flex-wrap justify-center gap-2 mt-4 text-sm text-gray-300">
              <span>Popular:</span>
              {['Whitefield 2BHK', 'Koramangala Rent', 'HSR Layout Villa', 'Electronic City 1BHK'].map((q) => (
                <button
                  key={q}
                  onClick={() => {
                    const parts = q.split(' ');
                    navigate(`/search?listing_type=${listingType}&locality_name=${parts[0]}`);
                  }}
                  className="text-brand-300 hover:text-white transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative border-t border-white/10 bg-black/20 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[
                { label: 'Active Listings', value: '5,000+' },
                { label: 'Localities', value: '50+' },
                { label: 'Verified Properties', value: '2,000+' },
                { label: 'Happy Customers', value: '10,000+' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-2xl font-bold text-white">{value}</p>
                  <p className="text-xs text-gray-400">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── POPULAR LOCALITIES ── */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Popular Localities
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Browse properties by neighbourhood</p>
          </div>
          <Link
            to="/search"
            className="text-sm text-brand-500 hover:text-brand-600 font-medium hidden md:block"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {POPULAR_LOCALITIES.map(({ name, desc, icon }) => (
            <Link
              key={name}
              to={`/search?locality_name=${encodeURIComponent(name)}&listing_type=${listingType}`}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-100 dark:border-gray-700 hover:border-brand-300 hover:shadow-md transition-all"
            >
              <div className="text-3xl mb-2">{icon}</div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm group-hover:text-brand-600 transition-colors">
                {name}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── FEATURED PROPERTIES ── */}
      <section className="py-8 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Featured Properties
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Handpicked premium listings</p>
            </div>
            <Link to="/search?is_featured=true" className="text-sm text-brand-500 hover:text-brand-600 font-medium hidden md:block">
              View all →
            </Link>
          </div>

          {loadingFeatured ? (
            <Spinner className="py-12" />
          ) : featured.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map((p) => <PropertyCard key={p.id} property={p} />)}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <HomeModernIcon className="h-12 w-12 mx-auto mb-3 opacity-40" />
              <p>No featured properties yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* ── RECENTLY ADDED ── */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Recently Added
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Fresh listings just posted</p>
          </div>
          <Link to="/search?ordering=-created_at" className="text-sm text-brand-500 hover:text-brand-600 font-medium hidden md:block">
            View all →
          </Link>
        </div>

        {recent.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recent.map((p) => <PropertyCard key={p.id} property={p} />)}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-400">
            <p>No properties listed yet. Be the first to post!</p>
          </div>
        )}
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">How It Works</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Simple steps to find or list your property</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* For Buyers */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 text-xs font-bold px-2 py-0.5 rounded-full">For Buyers & Renters</span>
              </h3>
              <div className="space-y-6">
                {HOW_IT_WORKS_BUYER.map(({ step, title, desc }) => (
                  <div key={step} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-500 text-white font-bold flex items-center justify-center text-sm">
                      {step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{title}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to={`/search?listing_type=RENT`}
                className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-white bg-brand-500 hover:bg-brand-600 px-5 py-2.5 rounded-xl transition-colors"
              >
                Start Searching →
              </Link>
            </div>

            {/* For Sellers */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <span className="bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 text-xs font-bold px-2 py-0.5 rounded-full">For Sellers & Owners</span>
              </h3>
              <div className="space-y-6">
                {HOW_IT_WORKS_SELLER.map(({ step, title, desc }) => (
                  <div key={step} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-500 text-white font-bold flex items-center justify-center text-sm">
                      {step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{title}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-white bg-green-600 hover:bg-green-700 px-5 py-2.5 rounded-xl transition-colors"
              >
                List Your Property →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-16 bg-brand-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Have a property to sell or rent?
          </h2>
          <p className="text-brand-100 text-lg mb-8">
            Post your property for free and reach thousands of buyers and tenants in Bengaluru.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-brand-600 font-bold px-8 py-3 rounded-xl hover:bg-brand-50 transition-colors"
            >
              Post Your Property
            </Link>
            <Link
              to="/search"
              className="border-2 border-white text-white font-bold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors"
            >
              Browse Properties
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
