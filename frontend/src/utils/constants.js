// User roles
export const ROLES = {
  BUYER: 'BUYER',
  TENANT: 'TENANT',
  SELLER: 'SELLER',
  OWNER: 'OWNER',
  AGENT: 'AGENT',
  ADMIN: 'ADMIN',
};

// Listing types
export const LISTING_TYPES = [
  { value: 'SALE', label: 'Buy' },
  { value: 'RENT', label: 'Rent' },
];

// Property types
export const PROPERTY_TYPES = [
  { value: 'APARTMENT', label: 'Apartment' },
  { value: 'VILLA', label: 'Villa' },
  { value: 'INDEPENDENT_HOUSE', label: 'Independent House' },
  { value: 'PLOT', label: 'Plot' },
  { value: 'PG', label: 'PG / Co-living' },
  { value: 'COMMERCIAL', label: 'Commercial' },
];

// BHK options
export const BHK_OPTIONS = [1, 2, 3, 4, 5];

// Furnishing types
export const FURNISHING_TYPES = [
  { value: 'FULLY_FURNISHED', label: 'Fully Furnished' },
  { value: 'SEMI_FURNISHED', label: 'Semi Furnished' },
  { value: 'UNFURNISHED', label: 'Unfurnished' },
];

// Property statuses
export const PROPERTY_STATUSES = [
  { value: 'DRAFT', label: 'Draft' },
  { value: 'PENDING_REVIEW', label: 'Pending Review' },
  { value: 'ACTIVE', label: 'Active' },
  { value: 'RESERVED', label: 'Reserved' },
  { value: 'UNDER_NEGOTIATION', label: 'Under Negotiation' },
  { value: 'RENTED', label: 'Rented' },
  { value: 'SOLD', label: 'Sold' },
  { value: 'INACTIVE', label: 'Inactive' },
  { value: 'REJECTED', label: 'Rejected' },
];

// Lead statuses
export const LEAD_STATUSES = [
  { value: 'NEW', label: 'New', color: 'blue' },
  { value: 'CONTACTED', label: 'Contacted', color: 'yellow' },
  { value: 'QUALIFIED', label: 'Qualified', color: 'purple' },
  { value: 'SITE_VISIT_SCHEDULED', label: 'Visit Scheduled', color: 'orange' },
  { value: 'SITE_VISIT_COMPLETED', label: 'Visit Done', color: 'teal' },
  { value: 'NEGOTIATION', label: 'Negotiation', color: 'indigo' },
  { value: 'CLOSED', label: 'Closed', color: 'green' },
  { value: 'LOST', label: 'Lost', color: 'red' },
];

// Verification statuses
export const VERIFICATION_STATUSES = {
  NOT_SUBMITTED: { label: 'Not Submitted', color: 'gray' },
  SUBMITTED: { label: 'Submitted', color: 'blue' },
  UNDER_REVIEW: { label: 'Under Review', color: 'yellow' },
  VERIFIED: { label: 'Verified', color: 'green' },
  REJECTED: { label: 'Rejected', color: 'red' },
};

// Sort options
export const SORT_OPTIONS = [
  { value: '-created_at', label: 'Newest First' },
  { value: 'price', label: 'Price: Low to High' },
  { value: '-price', label: 'Price: High to Low' },
  { value: 'monthly_rent', label: 'Rent: Low to High' },
  { value: '-monthly_rent', label: 'Rent: High to Low' },
  { value: 'area_sqft', label: 'Area: Small to Large' },
  { value: '-area_sqft', label: 'Area: Large to Small' },
  { value: '-views_count', label: 'Most Viewed' },
];

// Bengaluru map defaults
export const BENGALURU_CENTER = [12.9716, 77.5946];
export const BENGALURU_DEFAULT_ZOOM = 12;

// Image categories
export const IMAGE_CATEGORIES = [
  { value: 'EXTERIOR', label: 'Exterior' },
  { value: 'LIVING_ROOM', label: 'Living Room' },
  { value: 'BEDROOM', label: 'Bedroom' },
  { value: 'KITCHEN', label: 'Kitchen' },
  { value: 'BATHROOM', label: 'Bathroom' },
  { value: 'BALCONY', label: 'Balcony' },
  { value: 'PARKING', label: 'Parking' },
  { value: 'AMENITIES', label: 'Amenities' },
  { value: 'FLOOR_PLAN', label: 'Floor Plan' },
  { value: 'OTHER', label: 'Other' },
];

// Report reasons
export const REPORT_REASONS = [
  { value: 'FAKE_PROPERTY', label: 'Fake Property' },
  { value: 'WRONG_PRICE', label: 'Wrong Price' },
  { value: 'ALREADY_RENTED', label: 'Already Rented' },
  { value: 'ALREADY_SOLD', label: 'Already Sold' },
  { value: 'INCORRECT_LOCATION', label: 'Incorrect Location' },
  { value: 'MISLEADING_PHOTOS', label: 'Misleading Photos' },
  { value: 'DUPLICATE', label: 'Duplicate Listing' },
  { value: 'SUSPICIOUS', label: 'Suspicious Activity' },
  { value: 'OTHER', label: 'Other' },
];

// Demo credentials
export const DEMO_USERS = [
  { email: 'admin@demo.com', password: 'Demo@1234', role: 'ADMIN' },
  { email: 'agent@demo.com', password: 'Demo@1234', role: 'AGENT' },
  { email: 'seller@demo.com', password: 'Demo@1234', role: 'SELLER' },
  { email: 'buyer@demo.com', password: 'Demo@1234', role: 'BUYER' },
  { email: 'tenant@demo.com', password: 'Demo@1234', role: 'TENANT' },
];
