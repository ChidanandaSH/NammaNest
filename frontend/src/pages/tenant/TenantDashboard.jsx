export default function TenantDashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tenant Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: 'Browse Properties', desc: 'Search for rental properties in Bengaluru', href: '/search?listing_type=RENT', color: 'brand' },
          { title: 'My Applications', desc: 'Track your rental applications', href: '/tenant/applications', color: 'blue' },
          { title: 'Saved Properties', desc: 'View your saved/favourite properties', href: '/saved', color: 'red' },
        ].map(({ title, desc, href, color }) => (
          <a key={title} href={href} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow">
            <h3 className={`font-bold text-${color}-600 mb-1`}>{title}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{desc}</p>
          </a>
        ))}
      </div>
    </div>
  );
}