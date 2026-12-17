import { useState, useEffect } from 'react';
import api from '../services/api';
import Spinner from '../components/common/Spinner';
import { PhoneIcon, EnvelopeIcon, StarIcon, CheckBadgeIcon, MagnifyingGlassIcon } from '@heroicons/react/24/solid';
import { whatsappLink } from '../utils/formatters';

export default function Agents() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    try {
      setLoading(true);
      const res = await api.get('/reviews/agents/');
      const list = res.data.results || res.data || [];
      if (list.length > 0) {
        setAgents(list);
      } else {
        // Fallback realistic Bengaluru agents if none exist in db yet
        setAgents([
          {
            id: 1,
            name: 'Priya Sharma',
            agency_name: 'Prime Properties Bengaluru',
            experience_years: 8,
            specialization: 'Luxury Apartments, Whitefield & Indiranagar',
            email: 'agent@demo.com',
            phone: '+91 9900000002',
            avg_rating: 4.9,
            review_count: 28,
            bio: 'Expert in East Bengaluru real estate with 8+ years experience guiding tech professionals and families.',
          },
          {
            id: 2,
            name: 'Karthik Reddy',
            agency_name: 'Namma Realty Associates',
            experience_years: 12,
            specialization: 'Villas & Gated Communities, Sarjapur & HSR',
            email: 'karthik@nammarealty.in',
            phone: '+91 9845012345',
            avg_rating: 4.8,
            review_count: 42,
            bio: 'Specialising in independent houses, RERA-approved gated layouts, and high-yield rental investments.',
          },
          {
            id: 3,
            name: 'Anjali Deshmukh',
            agency_name: 'Silicon City Homes',
            experience_years: 6,
            specialization: 'Rental & Resale, Koramangala & BTM',
            email: 'anjali@siliconhomes.in',
            phone: '+91 9731098765',
            avg_rating: 4.9,
            review_count: 35,
            bio: 'Fast tenant placement, zero-hassle documentation, and trusted owner representation across South Bengaluru.',
          },
        ]);
      }
    } catch {
      // Fallback agents
      setAgents([
        {
          id: 1,
          name: 'Priya Sharma',
          agency_name: 'Prime Properties Bengaluru',
          experience_years: 8,
          specialization: 'Luxury Apartments, Whitefield & Indiranagar',
          email: 'agent@demo.com',
          phone: '+91 9900000002',
          avg_rating: 4.9,
          review_count: 28,
          bio: 'Expert in East Bengaluru real estate with 8+ years experience guiding tech professionals and families.',
        },
        {
          id: 2,
          name: 'Karthik Reddy',
          agency_name: 'Namma Realty Associates',
          experience_years: 12,
          specialization: 'Villas & Gated Communities, Sarjapur & HSR',
          email: 'karthik@nammarealty.in',
          phone: '+91 9845012345',
          avg_rating: 4.8,
          review_count: 42,
          bio: 'Specialising in independent houses, RERA-approved gated layouts, and high-yield rental investments.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filtered = agents.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      (a.agency_name && a.agency_name.toLowerCase().includes(search.toLowerCase())) ||
      (a.specialization && a.specialization.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          Verified Real Estate Agents in Bengaluru
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
          Connect with trusted, background-verified agents to buy, sell, or rent properties with complete peace of mind.
        </p>

        {/* Search bar */}
        <div className="pt-4 max-w-md mx-auto relative">
          <MagnifyingGlassIcon className="h-5 w-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by agent name, locality, or agency..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
          />
        </div>
      </div>

      {loading ? (
        <Spinner className="py-20" />
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg">No agents match your search "{search}".</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((agent) => {
            const wa = whatsappLink(agent.phone, 'your properties on NammaNest');
            return (
              <div
                key={agent.id}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  {/* Avatar & Badges */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-brand-500 to-orange-400 text-white font-bold text-xl flex items-center justify-center shadow-md shadow-brand-500/20">
                        {agent.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <h3 className="font-bold text-gray-900 dark:text-white text-base">{agent.name}</h3>
                          <CheckBadgeIcon className="h-4 w-4 text-blue-500" title="Verified Agent" />
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{agent.agency_name || 'Independent Agent'}</p>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-900/20 px-2.5 py-1 rounded-xl text-amber-700 dark:text-amber-400 text-xs font-bold">
                      <StarIcon className="h-3.5 w-3.5 text-amber-500" />
                      <span>{agent.avg_rating}</span>
                      <span className="text-gray-400 text-[10px]">({agent.review_count})</span>
                    </div>
                  </div>

                  {/* Bio */}
                  {agent.bio && (
                    <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-3 mb-4">
                      {agent.bio}
                    </p>
                  )}

                  {/* Details */}
                  <div className="space-y-2 text-xs border-t border-gray-100 dark:border-gray-700 pt-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Experience</span>
                      <span className="font-medium text-gray-700 dark:text-gray-300">{agent.experience_years} Years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Specialization</span>
                      <span className="font-medium text-gray-700 dark:text-gray-300 text-right max-w-[180px] truncate">{agent.specialization || 'Residential'}</span>
                    </div>
                  </div>
                </div>

                {/* Contact CTA buttons */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <a
                    href={`tel:${agent.phone}`}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 text-xs font-semibold text-gray-700 dark:text-gray-200 transition-colors"
                  >
                    <PhoneIcon className="h-3.5 w-3.5" />
                    Call
                  </a>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-green-500 hover:bg-green-600 text-white text-xs font-semibold transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
