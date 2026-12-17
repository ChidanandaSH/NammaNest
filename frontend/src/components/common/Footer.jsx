import { Link } from 'react-router-dom';
import { HomeModernIcon } from '@heroicons/react/24/outline';

const LOCALITIES = [
  'Whitefield', 'Koramangala', 'HSR Layout', 'Indiranagar',
  'Electronic City', 'Marathahalli', 'Bellandur', 'Hebbal',
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <HomeModernIcon className="h-7 w-7 text-brand-400" />
              <span className="text-lg font-bold text-white">
                Namma<span className="text-brand-400">Nest</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Bengaluru's trusted real estate and rental marketplace. Find your perfect home in India's Silicon Valley.
            </p>
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} NammaNest. All rights reserved.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/search?listing_type=SALE" className="hover:text-brand-400 transition-colors">Buy Property</Link></li>
              <li><Link to="/search?listing_type=RENT" className="hover:text-brand-400 transition-colors">Rent Property</Link></li>
              <li><Link to="/seller/create" className="hover:text-brand-400 transition-colors">Post Property</Link></li>
              <li><Link to="/agents" className="hover:text-brand-400 transition-colors">Find Agents</Link></li>
              <li><Link to="/compare" className="hover:text-brand-400 transition-colors">Compare Properties</Link></li>
            </ul>
          </div>

          {/* Popular Localities */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Popular Localities</h3>
            <ul className="space-y-2 text-sm">
              {LOCALITIES.map((loc) => (
                <li key={loc}>
                  <Link
                    to={`/search?locality_name=${encodeURIComponent(loc)}`}
                    className="hover:text-brand-400 transition-colors"
                  >
                    {loc}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-brand-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-brand-400 transition-colors">Contact</Link></li>
              <li><Link to="/privacy" className="hover:text-brand-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-brand-400 transition-colors">Terms of Service</Link></li>
            </ul>
            <div className="mt-4 p-3 bg-gray-800 rounded-lg text-xs text-gray-400">
              <p className="font-medium text-gray-300 mb-1">Demo Credentials</p>
              <p>admin@demo.com</p>
              <p>agent@demo.com</p>
              <p>seller@demo.com</p>
              <p className="mt-1 text-gray-500">Password: Demo@1234</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}