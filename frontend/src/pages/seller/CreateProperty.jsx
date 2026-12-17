import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { propertyService, amenityService } from '../../services/propertyService';
import { localityService } from '../../services/authService';
import { LocationPickerMap } from '../../components/map/PropertyMap';
import { PROPERTY_TYPES, LISTING_TYPES, FURNISHING_TYPES, BHK_OPTIONS } from '../../utils/constants';
import toast from 'react-hot-toast';
import { ArrowLeftIcon, PhotoIcon } from '@heroicons/react/24/outline';

export default function CreateProperty() {
  const navigate = useNavigate();
  const [localities, setLocalities] = useState([]);
  const [amenitiesList, setAmenitiesList] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    title: '',
    description: '',
    listing_type: 'SALE',
    property_type: 'APARTMENT',
    locality: '',
    address: '',
    pincode: '560001',
    latitude: 12.9716,
    longitude: 77.5946,
    price: '',
    monthly_rent: '',
    security_deposit: '',
    maintenance_charge: '',
    area_sqft: '',
    bedrooms: '2',
    bathrooms: '2',
    furnishing: 'SEMI_FURNISHED',
    floor_number: '1',
    total_floors: '5',
    parking: true,
    parking_count: 1,
    gated_community: true,
    power_backup: true,
    pet_friendly: false,
    facing: 'East',
    status: 'ACTIVE',
  });

  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');

  useEffect(() => {
    localityService.list().then((res) => setLocalities(res.data.results || res.data || [])).catch(() => {});
    amenityService.list().then((res) => setAmenitiesList(res.data.results || res.data || [])).catch(() => {});
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleLocalityChange = (e) => {
    const locId = e.target.value;
    setForm((prev) => ({ ...prev, locality: locId }));
    const loc = localities.find((l) => String(l.id) === String(locId));
    if (loc && loc.latitude && loc.longitude) {
      setForm((prev) => ({
        ...prev,
        latitude: parseFloat(loc.latitude),
        longitude: parseFloat(loc.longitude),
      }));
    }
  };

  const handleLocationChange = (lat, lng) => {
    setForm((prev) => ({
      ...prev,
      latitude: lat,
      longitude: lng,
    }));
  };

  const toggleAmenity = (id) => {
    setSelectedAmenities((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.locality) {
      toast.error('Please select a locality in Bengaluru');
      return;
    }
    if (!form.title.trim()) {
      toast.error('Title is required');
      return;
    }
    if (!form.area_sqft) {
      toast.error('Area is required');
      return;
    }

    try {
      setSubmitting(true);
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (v !== '' && v !== null && v !== undefined) {
          data.append(k, v);
        }
      });

      selectedAmenities.forEach((amenityId) => {
        data.append('amenity_ids', amenityId);
      });

      const res = await propertyService.create(data);
      const createdProp = res.data;

      // If an image was selected, upload it
      if (imageFile && createdProp.id) {
        const imgData = new FormData();
        imgData.append('image', imageFile);
        imgData.append('is_primary', 'true');
        imgData.append('category', 'EXTERIOR');
        await propertyService.uploadImage(createdProp.id, imgData).catch(() => {});
      }

      toast.success('Property listed successfully!');
      navigate('/seller/properties');
    } catch (err) {
      const msg = err?.response?.data?.detail || 'Failed to create property listing';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">List a New Property</h1>
          <p className="text-sm text-gray-500">Reach thousands of buyers and tenants across Bengaluru</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 space-y-4">
          <h2 className="font-bold text-gray-900 dark:text-white text-lg">Basic Information</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Property Title *
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Spacious 3 BHK Apartment in Whitefield with Lake View"
              required
              className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Listing Type *
              </label>
              <select
                name="listing_type"
                value={form.listing_type}
                onChange={handleChange}
                className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
              >
                {LISTING_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Property Type *
              </label>
              <select
                name="property_type"
                value={form.property_type}
                onChange={handleChange}
                className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
              >
                {PROPERTY_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              placeholder="Highlight proximity to tech parks, metro stations, ventilation, sunlight, and fixtures..."
              className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white resize-none"
            />
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 space-y-4">
          <h2 className="font-bold text-gray-900 dark:text-white text-lg">Pricing</h2>

          {form.listing_type === 'SALE' ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Selling Price (₹) *
              </label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="e.g. 7500000 (75 Lakhs)"
                required
                className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Monthly Rent (₹) *
                </label>
                <input
                  type="number"
                  name="monthly_rent"
                  value={form.monthly_rent}
                  onChange={handleChange}
                  placeholder="e.g. 35000"
                  required
                  className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Security Deposit (₹)
                </label>
                <input
                  type="number"
                  name="security_deposit"
                  value={form.security_deposit}
                  onChange={handleChange}
                  placeholder="e.g. 100000"
                  className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Maintenance (₹/mo)
                </label>
                <input
                  type="number"
                  name="maintenance_charge"
                  value={form.maintenance_charge}
                  onChange={handleChange}
                  placeholder="e.g. 3000"
                  className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          )}
        </div>

        {/* Property Specs */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 space-y-4">
          <h2 className="font-bold text-gray-900 dark:text-white text-lg">Property Specifications</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Bedrooms (BHK)
              </label>
              <select
                name="bedrooms"
                value={form.bedrooms}
                onChange={handleChange}
                className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
              >
                {BHK_OPTIONS.map((b) => (
                  <option key={b.value} value={b.value}>{b.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Bathrooms
              </label>
              <input
                type="number"
                name="bathrooms"
                value={form.bathrooms}
                onChange={handleChange}
                min="0"
                className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Area (Sq. Ft) *
              </label>
              <input
                type="number"
                name="area_sqft"
                value={form.area_sqft}
                onChange={handleChange}
                placeholder="e.g. 1450"
                required
                className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Furnishing
              </label>
              <select
                name="furnishing"
                value={form.furnishing}
                onChange={handleChange}
                className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
              >
                {FURNISHING_TYPES.map((f) => (
                  <option key={f.value} value={f.value}>{f.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Floor No.</label>
              <input
                type="number"
                name="floor_number"
                value={form.floor_number}
                onChange={handleChange}
                className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Total Floors</label>
              <input
                type="number"
                name="total_floors"
                value={form.total_floors}
                onChange={handleChange}
                className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Facing</label>
              <select
                name="facing"
                value={form.facing}
                onChange={handleChange}
                className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
              >
                <option value="East">East</option>
                <option value="North">North</option>
                <option value="North-East">North-East</option>
                <option value="West">West</option>
                <option value="South">South</option>
              </select>
            </div>
          </div>

          {/* Checkboxes */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                name="parking"
                checked={form.parking}
                onChange={handleChange}
                className="rounded text-brand-500 focus:ring-brand-500"
              />
              Parking Available
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                name="gated_community"
                checked={form.gated_community}
                onChange={handleChange}
                className="rounded text-brand-500 focus:ring-brand-500"
              />
              Gated Community
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                name="power_backup"
                checked={form.power_backup}
                onChange={handleChange}
                className="rounded text-brand-500 focus:ring-brand-500"
              />
              Power Backup
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                name="pet_friendly"
                checked={form.pet_friendly}
                onChange={handleChange}
                className="rounded text-brand-500 focus:ring-brand-500"
              />
              Pet Friendly
            </label>
          </div>
        </div>

        {/* Location & Map */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 space-y-4">
          <h2 className="font-bold text-gray-900 dark:text-white text-lg">Location & Map Coordinates</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Bengaluru Locality *
              </label>
              <select
                name="locality"
                value={form.locality}
                onChange={handleLocalityChange}
                required
                className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
              >
                <option value="">Select locality...</option>
                {localities.map((loc) => (
                  <option key={loc.id} value={loc.id}>{loc.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Pincode
              </label>
              <input
                type="text"
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                placeholder="560001"
                className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Address
            </label>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Building name, street, landmarks..."
              className="w-full rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 text-gray-900 dark:text-white"
            />
          </div>

          {/* Interactive Mapbox Map Location Picker */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Pin Location on Mapbox Map
            </label>
            <LocationPickerMap
              initialLat={form.latitude}
              initialLng={form.longitude}
              onChange={handleLocationChange}
              height="300px"
            />
          </div>
        </div>

        {/* Amenities Selection */}
        {amenitiesList.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 space-y-4">
            <h2 className="font-bold text-gray-900 dark:text-white text-lg">Amenities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {amenitiesList.map((a) => {
                const isSelected = selectedAmenities.includes(a.id);
                return (
                  <button
                    type="button"
                    key={a.id}
                    onClick={() => toggleAmenity(a.id)}
                    className={`flex items-center gap-2 p-3 rounded-xl border text-left text-xs font-medium transition-all ${
                      isSelected
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <span>{isSelected ? '✓' : '+'}</span>
                    <span>{a.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Image Upload */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 space-y-4">
          <h2 className="font-bold text-gray-900 dark:text-white text-lg">Property Photo</h2>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl p-6 cursor-pointer hover:border-brand-500 transition-colors w-full sm:w-64">
              <PhotoIcon className="h-10 w-10 text-gray-400 mb-2" />
              <span className="text-xs text-brand-500 font-semibold">Upload Photo</span>
              <span className="text-[10px] text-gray-400 mt-1">PNG, JPG up to 10MB</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {previewUrl && (
              <div className="relative w-48 h-32 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
                <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/seller/properties')}
            className="px-6 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 text-sm font-semibold"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-8 py-2.5 rounded-xl disabled:opacity-50 text-sm shadow-md shadow-brand-500/20"
          >
            {submitting ? 'Publishing Property…' : 'Publish Property'}
          </button>
        </div>
      </form>
    </div>
  );
}