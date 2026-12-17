import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  HeartIcon, PhoneIcon, ChatBubbleLeftIcon, ShareIcon, FlagIcon,
  MapPinIcon, HomeIcon, CalendarDaysIcon,
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { propertyService } from '../services/propertyService';
import { inquiryService, visitService, reportService } from '../services/authService';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';
import PropertyGallery from '../components/property/PropertyGallery';
import EMICalculator from '../components/property/EMICalculator';
import PropertyCard from '../components/property/PropertyCard';
import { SinglePropertyMap } from '../components/map/PropertyMap';
import Spinner from '../components/common/Spinner';
import {
  formatPrice, formatRupees, formatArea, formatPricePerSqft,
  whatsappLink, bhkLabel, formatDate, timeAgo
} from '../utils/formatters';
import { REPORT_REASONS } from '../utils/constants';
import toast from 'react-hot-toast';

function InfoRow({ label, value }) {
  if (!value && value !== 0) return null;
  return (
    <div className="flex items-start gap-2 py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
      <span className="text-sm text-gray-500 dark:text-gray-400 flex-1">{label}</span>
      <span className="text-sm font-medium text-gray-900 dark:text-white text-right">{value}</span>
    </div>
  );
}

function ContactPanel({ property, agent }) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [showVisit, setShowVisit] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [enquiryMsg, setEnquiryMsg] = useState('');
  const [enquiryPhone, setEnquiryPhone] = useState('');
  const [enquiryEmail, setEnquiryEmail] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [reportReason, setReportReason] = useState('');
  const [reportDesc, setReportDesc] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const phone = agent?.phone || property.owner_phone || '919999999999';
  const waLink = whatsappLink(phone, property.title, property.id);

  const handleEnquiry = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { navigate('/login'); return; }
    try {
      setSubmitting(true);
      await inquiryService.create({
        property: property.id,
        message: enquiryMsg,
        phone: enquiryPhone,
        email: enquiryEmail,
      });
      toast.success('Enquiry sent! The owner/agent will contact you soon.');
      setShowEnquiry(false);
      setEnquiryMsg('');
    } catch {
      toast.error('Failed to send enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVisit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { navigate('/login'); return; }
    try {
      setSubmitting(true);
      await visitService.create({
        property: property.id,
        preferred_date: visitDate,
        preferred_time: visitTime,
      });
      toast.success('Site visit requested! You will receive a confirmation shortly.');
      setShowVisit(false);
    } catch {
      toast.error('Failed to schedule visit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReport = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await reportService.create({
        property: property.id,
        reason: reportReason,
        description: reportDesc,
      });
      toast.success('Report submitted. Our team will review it.');
      setShowReport(false);
    } catch {
      toast.error('Failed to submit report.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Price */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
        <div className="mb-4">
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatPrice(
              property.listing_type === 'RENT' ? property.monthly_rent : property.price,
              property.listing_type
            )}
          </p>
          {property.listing_type === 'RENT' && property.security_deposit && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Security Deposit: {formatRupees(property.security_deposit)}
            </p>
          )}
          {property.listing_type === 'RENT' && property.maintenance_charge > 0 && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Maintenance: {formatRupees(property.maintenance_charge)}/mo
            </p>
          )}
        </div>

        {/* Owner/Agent info */}
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-700">
          <div className="h-10 w-10 rounded-full bg-brand-100 dark:bg-brand-900 flex items-center justify-center text-brand-600 font-bold text-sm">
            {(agent?.name || property.owner_name || 'O')[0]?.toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              {agent?.name || property.owner_name || 'Owner'}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
              {agent ? 'Agent' : 'Owner'} · {timeAgo(property.created_at)}
            </p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="space-y-2 pt-4">
          <button
            onClick={() => setShowEnquiry(true)}
            className="w-full bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Send Enquiry
          </button>

          <button
            onClick={() => setShowVisit(true)}
            className="w-full border-2 border-brand-500 text-brand-600 dark:text-brand-400 font-semibold py-2.5 rounded-xl hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors"
          >
            Schedule Site Visit
          </button>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={`tel:${phone}`}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <PhoneIcon className="h-4 w-4" />
              Call
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-green-500 hover:bg-green-600 text-sm font-medium text-white transition-colors"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Report */}
      <button
        onClick={() => setShowReport(true)}
        className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-500 transition-colors mx-auto"
      >
        <FlagIcon className="h-3.5 w-3.5" />
        Report this property
      </button>

      {/* Enquiry modal */}
      {showEnquiry && (
        <Modal onClose={() => setShowEnquiry(false)} title="Send Enquiry">
          <form onSubmit={handleEnquiry} className="space-y-3">
            <textarea
              value={enquiryMsg}
              onChange={(e) => setEnquiryMsg(e.target.value)}
              placeholder={`Hi, I am interested in "${property.title}". Is it still available?`}
              rows={4}
              required
              className="w-full rounded-xl bg-gray-100 dark:bg-gray-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-800 dark:text-gray-200 resize-none"
            />
            <input
              type="tel"
              value={enquiryPhone}
              onChange={(e) => setEnquiryPhone(e.target.value)}
              placeholder="Your phone number"
              required
              className="w-full rounded-xl bg-gray-100 dark:bg-gray-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-800 dark:text-gray-200"
            />
            <input
              type="email"
              value={enquiryEmail}
              onChange={(e) => setEnquiryEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="w-full rounded-xl bg-gray-100 dark:bg-gray-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-800 dark:text-gray-200"
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50"
            >
              {submitting ? 'Sending…' : 'Send Enquiry'}
            </button>
          </form>
        </Modal>
      )}

      {/* Visit modal */}
      {showVisit && (
        <Modal onClose={() => setShowVisit(false)} title="Schedule Site Visit">
          <form onSubmit={handleVisit} className="space-y-3">
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Preferred Date</label>
              <input
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                required
                className="w-full rounded-xl bg-gray-100 dark:bg-gray-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-800 dark:text-gray-200"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Preferred Time</label>
              <input
                type="time"
                value={visitTime}
                onChange={(e) => setVisitTime(e.target.value)}
                required
                className="w-full rounded-xl bg-gray-100 dark:bg-gray-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-800 dark:text-gray-200"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50"
            >
              {submitting ? 'Scheduling…' : 'Request Visit'}
            </button>
          </form>
        </Modal>
      )}

      {/* Report modal */}
      {showReport && (
        <Modal onClose={() => setShowReport(false)} title="Report Property">
          <form onSubmit={handleReport} className="space-y-3">
            <select
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              required
              className="w-full rounded-xl bg-gray-100 dark:bg-gray-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-800 dark:text-gray-200"
            >
              <option value="">Select reason...</option>
              {REPORT_REASONS.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            <textarea
              value={reportDesc}
              onChange={(e) => setReportDesc(e.target.value)}
              placeholder="Additional details (optional)"
              rows={3}
              className="w-full rounded-xl bg-gray-100 dark:bg-gray-700 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-800 dark:text-gray-200 resize-none"
            />
            <button
              type="submit"
              disabled={submitting || !reportReason}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50"
            >
              {submitting ? 'Submitting…' : 'Submit Report'}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}

function Modal({ onClose, title, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700">
          <h3 className="font-bold text-gray-900 dark:text-white">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500">
            ✕
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

export default function PropertyDetail() {
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      setLoading(true);
      const res = await propertyService.detail(id);
      setProperty(res.data);
      // Fetch similar
      try {
        const simRes = await propertyService.similar(id);
        setSimilar(simRes.data.results || simRes.data || []);
      } catch {
        setSimilar([]);
      }
    } catch {
      setError('Property not found.');
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = async () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    await toggleFavorite(property.id);
  };

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><Spinner size="lg" /></div>;
  if (error || !property) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-gray-500 gap-4">
      <p>{error || 'Property not found'}</p>
      <Link to="/search" className="text-brand-500 hover:underline">Back to Search</Link>
    </div>
  );

  const isFav = isFavorite(property.id);
  const price = property.listing_type === 'RENT' ? property.monthly_rent : property.price;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-brand-500">Home</Link>
        <span>/</span>
        <Link to="/search" className="hover:text-brand-500">Search</Link>
        <span>/</span>
        <span className="text-gray-900 dark:text-white line-clamp-1">{property.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Main content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Gallery */}
          <PropertyGallery images={property.images || []} title={property.title} />

          {/* Title & basic info */}
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-grow">
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                    property.listing_type === 'RENT' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                  }`}>
                    For {property.listing_type === 'RENT' ? 'Rent' : 'Sale'}
                  </span>
                  {property.verification_status === 'VERIFIED' && (
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-400">
                      ✓ Verified
                    </span>
                  )}
                  {property.is_featured && (
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-400">
                      ★ Featured
                    </span>
                  )}
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {property.title}
                </h1>
                <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 text-sm">
                  <MapPinIcon className="h-4 w-4 flex-shrink-0" />
                  <span>{property.address}, {property.locality_name || property.locality?.name}, Bengaluru - {property.pincode}</span>
                </div>
              </div>
              <button
                onClick={handleFavorite}
                className="flex-shrink-0 p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                aria-label={isFav ? 'Remove from saved' : 'Save property'}
              >
                {isFav ? (
                  <HeartSolidIcon className="h-5 w-5 text-red-500" />
                ) : (
                  <HeartIcon className="h-5 w-5 text-gray-400" />
                )}
              </button>
            </div>
          </div>

          {/* Key specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Area', value: formatArea(property.area_sqft), icon: '📐' },
              { label: 'Bedrooms', value: bhkLabel(property.bedrooms), icon: '🛏️' },
              { label: 'Bathrooms', value: property.bathrooms, icon: '🚿' },
              { label: 'Furnishing', value: property.furnishing?.replace('_', ' '), icon: '🪑' },
              { label: 'Floor', value: property.floor_number > 0 ? `${property.floor_number} of ${property.total_floors}` : null, icon: '🏢' },
              { label: 'Age', value: property.property_age > 0 ? `${property.property_age} yr${property.property_age > 1 ? 's' : ''}` : 'New', icon: '🗓️' },
              { label: 'Parking', value: property.parking ? `${property.parking_count || 1} space${property.parking_count > 1 ? 's' : ''}` : 'No Parking', icon: '🚗' },
              { label: 'Facing', value: property.facing, icon: '🧭' },
            ].filter(s => s.value).map(({ label, value, icon }) => (
              <div key={label} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 text-center">
                <div className="text-xl mb-1">{icon}</div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white capitalize">{value}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">About this Property</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Amenities */}
          {property.amenities?.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Amenities</h2>
              <div className="flex flex-wrap gap-2">
                {property.amenities.map((a) => (
                  <span key={a.id} className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-sm px-3 py-1.5 rounded-full border border-green-100 dark:border-green-800">
                    {a.name}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {property.gated_community && <span className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 text-xs px-3 py-1 rounded-full">Gated Community</span>}
                {property.power_backup && <span className="bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 text-xs px-3 py-1 rounded-full">Power Backup</span>}
                {property.pet_friendly && <span className="bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 text-xs px-3 py-1 rounded-full">Pet Friendly</span>}
              </div>
            </div>
          )}

          {/* Property Details */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Property Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
              <div>
                <InfoRow label="Property Type" value={property.property_type?.replace('_', ' ')} />
                <InfoRow label="Listed For" value={property.listing_type} />
                <InfoRow label="Area" value={formatArea(property.area_sqft)} />
                <InfoRow label="Carpet Area" value={property.carpet_area_sqft ? formatArea(property.carpet_area_sqft) : null} />
                <InfoRow label="Price per sq.ft" value={formatPricePerSqft(price, property.area_sqft)} />
                <InfoRow label="Water Source" value={property.water_source} />
              </div>
              <div>
                <InfoRow label="Status" value={property.status} />
                <InfoRow label="Possession" value={property.possession_status} />
                <InfoRow label="Available From" value={property.availability_date ? formatDate(property.availability_date) : null} />
                <InfoRow label="Construction" value={property.construction_status} />
                {property.rera_number && <InfoRow label="RERA No." value={property.rera_number} />}
                {property.rera_status && <InfoRow label="RERA Status" value={property.rera_status} />}
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Location</h2>
            <SinglePropertyMap
              latitude={property.latitude}
              longitude={property.longitude}
              title={property.title}
              height="280px"
            />
          </div>

          {/* EMI Calculator (sale only) */}
          {property.listing_type === 'SALE' && property.price && (
            <EMICalculator propertyPrice={parseFloat(property.price)} />
          )}

          {/* Similar properties */}
          {similar.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">You May Also Like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {similar.slice(0, 3).map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Contact panel */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-20">
            <ContactPanel property={property} agent={property.agent_detail} />
          </div>
        </div>
      </div>

      {/* Mobile sticky bottom bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 p-4 flex gap-3 z-30">
        <button
          onClick={handleFavorite}
          className="p-3 rounded-xl border border-gray-200 dark:border-gray-700"
        >
          {isFav ? (
            <HeartSolidIcon className="h-5 w-5 text-red-500" />
          ) : (
            <HeartIcon className="h-5 w-5 text-gray-500" />
          )}
        </button>
        <a
          href={`tel:${property.owner_phone || '919999999999'}`}
          className="flex-1 text-center bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold py-3 rounded-xl text-sm"
        >
          Call
        </a>
        <a
          href={whatsappLink(property.owner_phone, property.title, property.id)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl text-sm"
        >
          WhatsApp
        </a>
        <Link
          to={`/property/${property.id}#enquiry`}
          className="flex-1 text-center bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3 rounded-xl text-sm"
          onClick={() => document.querySelector('[data-enquiry]')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Enquire
        </Link>
      </div>
      {/* Spacer for mobile sticky bar */}
      <div className="lg:hidden h-20" />
    </div>
  );
}