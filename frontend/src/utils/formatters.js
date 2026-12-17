/**
 * Format currency in Indian Rupees
 */
export function formatPrice(amount, listing_type = 'SALE') {
  if (!amount) return 'Price on Request';
  const num = parseFloat(amount);
  if (listing_type === 'RENT') {
    return `₹${num.toLocaleString('en-IN')}/mo`;
  }
  if (num >= 10000000) {
    return `₹${(num / 10000000).toFixed(2)} Cr`;
  }
  if (num >= 100000) {
    return `₹${(num / 100000).toFixed(2)} L`;
  }
  return `₹${num.toLocaleString('en-IN')}`;
}

/**
 * Format raw number as ₹ with commas
 */
export function formatRupees(amount) {
  if (!amount) return '—';
  return `₹${parseFloat(amount).toLocaleString('en-IN')}`;
}

/**
 * Format area in sq.ft
 */
export function formatArea(sqft) {
  if (!sqft) return '—';
  return `${parseFloat(sqft).toLocaleString('en-IN')} sq.ft`;
}

/**
 * Calculate price per sq.ft
 */
export function pricePerSqft(price, area) {
  if (!price || !area || parseFloat(area) === 0) return null;
  return Math.round(parseFloat(price) / parseFloat(area));
}

/**
 * Format price per sq.ft
 */
export function formatPricePerSqft(price, area) {
  const ppsf = pricePerSqft(price, area);
  if (!ppsf) return null;
  return `₹${ppsf.toLocaleString('en-IN')}/sq.ft`;
}

/**
 * Calculate EMI
 */
export function calculateEMI(principal, annualRatePercent, tenureYears) {
  const P = parseFloat(principal);
  const r = parseFloat(annualRatePercent) / 12 / 100;
  const n = parseFloat(tenureYears) * 12;
  if (r === 0) return P / n;
  const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  return emi;
}

/**
 * Format date as "DD MMM YYYY"
 */
export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

/**
 * Time ago from date
 */
export function timeAgo(dateStr) {
  if (!dateStr) return '';
  const now = new Date();
  const then = new Date(dateStr);
  const diffMs = now - then;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
}

/**
 * Generate WhatsApp link
 */
export function whatsappLink(phone, propertyTitle, propertyId) {
  const clean = phone ? phone.replace(/\D/g, '') : '';
  const msg = encodeURIComponent(
    `Hi, I am interested in "${propertyTitle}" (ID: ${propertyId}) listed on NammaNest. Is it still available?`
  );
  return `https://wa.me/${clean || '919999999999'}?text=${msg}`;
}

/**
 * Truncate text
 */
export function truncate(text, maxLen = 120) {
  if (!text) return '';
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).trim() + '…';
}

/**
 * BHK label
 */
export function bhkLabel(bedrooms) {
  if (!bedrooms || bedrooms === 0) return 'Studio';
  return `${bedrooms} BHK`;
}
