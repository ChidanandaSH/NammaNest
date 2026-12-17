import os

base_dir = r"c:\Users\LENOVO\OneDrive\Desktop\PROJECT\RealEstate\nammanest\frontend\src"

files = {
    # Services
    "services/authService.js": "import api from './api';\nexport const login = (data) => api.post('/auth/login', data);\n",
    "services/propertyService.js": "import api from './api';\nexport const getProperties = (params) => api.get('/properties', { params });\n",
    "services/localityService.js": "import api from './api';\nexport const getLocalities = () => api.get('/localities');\n",
    "services/favoriteService.js": "import api from './api';\nexport const getFavorites = () => api.get('/favorites');\n",
    "services/inquiryService.js": "import api from './api';\nexport const submitInquiry = (data) => api.post('/inquiries', data);\n",
    "services/visitService.js": "import api from './api';\nexport const scheduleVisit = (data) => api.post('/visits', data);\n",
    "services/leadService.js": "import api from './api';\nexport const getLeads = () => api.get('/leads');\n",
    "services/adminService.js": "import api from './api';\nexport const getStats = () => api.get('/admin/stats');\n",
    
    # Contexts
    "context/CompareContext.jsx": """import { createContext, useState } from 'react';
export const CompareContext = createContext();
export const CompareProvider = ({ children }) => {
  const [compareList, setCompareList] = useState([]);
  return <CompareContext.Provider value={{ compareList, setCompareList }}>{children}</CompareContext.Provider>;
};
""",
    "context/FavoritesContext.jsx": """import { createContext, useState } from 'react';
export const FavoritesContext = createContext();
export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  return <FavoritesContext.Provider value={{ favorites, setFavorites }}>{children}</FavoritesContext.Provider>;
};
""",
    
    # Hooks
    "hooks/useAuth.js": "import { useAuth } from '../context/AuthContext';\nexport default useAuth;\n",
    "hooks/useProperties.js": """import { useState, useEffect } from 'react';
import { getProperties } from '../services/propertyService';
export default function useProperties(params) {
  const [properties, setProperties] = useState([]);
  useEffect(() => {
    getProperties(params).then(res => setProperties(res.data)).catch(console.error);
  }, [params]);
  return { properties };
}
""",
    "hooks/useDebounce.js": """import { useState, useEffect } from 'react';
export default function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}
""",
    "hooks/useLocalStorage.js": """import { useState } from 'react';
export default function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });
  return [storedValue, setStoredValue];
}
""",
    
    # Utils
    "utils/formatters.js": "export const formatCurrency = (amount) => `₹${amount.toLocaleString('en-IN')}`;\n",
    "utils/constants.js": "export const PROPERTY_TYPES = ['Apartment', 'Villa', 'Plot'];\n",
    "utils/helpers.js": "export const sleep = (ms) => new Promise(r => setTimeout(r, ms));\n",

    # Pages
    "pages/SearchResults.jsx": "export default function SearchResults() { return <div>Search Results</div>; }",
    "pages/PropertyDetail.jsx": "export default function PropertyDetail() { return <div>Property Detail</div>; }",
    "pages/Login.jsx": "export default function Login() { return <div>Login</div>; }",
    "pages/Register.jsx": "export default function Register() { return <div>Register</div>; }",
    "pages/Profile.jsx": "export default function Profile() { return <div>Profile</div>; }",
    "pages/SavedProperties.jsx": "export default function SavedProperties() { return <div>Saved Properties</div>; }",
    "pages/Compare.jsx": "export default function Compare() { return <div>Compare</div>; }",
    
    "pages/seller/SellerDashboard.jsx": "export default function SellerDashboard() { return <div>Seller Dashboard</div>; }",
    "pages/seller/SellerProperties.jsx": "export default function SellerProperties() { return <div>Seller Properties</div>; }",
    "pages/seller/CreateProperty.jsx": "export default function CreateProperty() { return <div>Create Property</div>; }",
    "pages/seller/EditProperty.jsx": "export default function EditProperty() { return <div>Edit Property</div>; }",

    "pages/agent/AgentDashboard.jsx": "export default function AgentDashboard() { return <div>Agent Dashboard</div>; }",
    "pages/agent/AgentLeads.jsx": "export default function AgentLeads() { return <div>Agent Leads</div>; }",
    "pages/agent/AgentVisits.jsx": "export default function AgentVisits() { return <div>Agent Visits</div>; }",

    "pages/tenant/TenantDashboard.jsx": "export default function TenantDashboard() { return <div>Tenant Dashboard</div>; }",
    "pages/tenant/Applications.jsx": "export default function Applications() { return <div>Applications</div>; }",
    "pages/tenant/Maintenance.jsx": "export default function Maintenance() { return <div>Maintenance</div>; }",

    "pages/admin/AdminDashboard.jsx": "export default function AdminDashboard() { return <div>Admin Dashboard</div>; }",
    "pages/admin/AdminUsers.jsx": "export default function AdminUsers() { return <div>Admin Users</div>; }",
    "pages/admin/AdminProperties.jsx": "export default function AdminProperties() { return <div>Admin Properties</div>; }",
    "pages/admin/AdminReports.jsx": "export default function AdminReports() { return <div>Admin Reports</div>; }",

    # Layouts
    "layouts/DashboardLayout.jsx": "export default function DashboardLayout({ children }) { return <div>{children}</div>; }",
    "layouts/AuthLayout.jsx": "export default function AuthLayout({ children }) { return <div>{children}</div>; }",

    # Components
    "components/common/Footer.jsx": "export default function Footer() { return <footer>Footer</footer>; }",
    "components/common/Button.jsx": "export default function Button({ children, onClick }) { return <button onClick={onClick}>{children}</button>; }",
    "components/common/Input.jsx": "export default function Input(props) { return <input {...props} />; }",
    "components/common/Modal.jsx": "export default function Modal({ children }) { return <div>{children}</div>; }",
    "components/common/Badge.jsx": "export default function Badge({ text }) { return <span>{text}</span>; }",
    "components/common/Spinner.jsx": "export default function Spinner() { return <div>Loading...</div>; }",

    "components/property/PropertyCard.jsx": "export default function PropertyCard() { return <div>Property Card</div>; }",
    "components/property/PropertyGrid.jsx": "export default function PropertyGrid() { return <div>Property Grid</div>; }",
    "components/property/PropertyGallery.jsx": "export default function PropertyGallery() { return <div>Property Gallery</div>; }",
    "components/property/AmenityList.jsx": "export default function AmenityList() { return <div>Amenity List</div>; }",
    "components/property/EMICalculator.jsx": "export default function EMICalculator() { return <div>EMI Calculator</div>; }",
    "components/property/ComparisonTable.jsx": "export default function ComparisonTable() { return <div>Comparison Table</div>; }",

    "components/map/PropertyMap.jsx": "export default function PropertyMap() { return <div>Property Map</div>; }",
    "components/map/MapMarker.jsx": "export default function MapMarker() { return <div>Map Marker</div>; }",
    "components/map/MapPopup.jsx": "export default function MapPopup() { return <div>Map Popup</div>; }",
    "components/map/MapControls.jsx": "export default function MapControls() { return <div>Map Controls</div>; }",

    "components/auth/LoginForm.jsx": "export default function LoginForm() { return <form>Login Form</form>; }",
    "components/auth/RegisterForm.jsx": "export default function RegisterForm() { return <form>Register Form</form>; }",
    "components/auth/ProtectedRoute.jsx": "export default function ProtectedRoute({ children }) { return <>{children}</>; }",

    "components/dashboard/StatsCard.jsx": "export default function StatsCard() { return <div>Stats Card</div>; }",
    
    "components/forms/EnquiryForm.jsx": "export default function EnquiryForm() { return <form>Enquiry Form</form>; }",
    "components/forms/SiteVisitForm.jsx": "export default function SiteVisitForm() { return <form>Site Visit Form</form>; }",
    "components/forms/PropertyForm.jsx": "export default function PropertyForm() { return <form>Property Form</form>; }"
}

for filepath, content in files.items():
    full_path = os.path.join(base_dir, filepath)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content)

print("Additional files generated.")
