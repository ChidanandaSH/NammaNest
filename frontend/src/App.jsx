import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CompareProvider } from './context/CompareContext';
import { FavoritesProvider } from './context/FavoritesContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Public pages
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import PropertyDetail from './pages/PropertyDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Compare from './pages/Compare';
import SavedProperties from './pages/SavedProperties';
import Profile from './pages/Profile';
import AgentsPage from './pages/Agents';

// Seller pages
import SellerDashboard from './pages/seller/SellerDashboard';
import SellerProperties from './pages/seller/SellerProperties';
import CreateProperty from './pages/seller/CreateProperty';
import EditProperty from './pages/seller/EditProperty';

// Agent pages
import AgentDashboard from './pages/agent/AgentDashboard';
import AgentLeads from './pages/agent/AgentLeads';
import AgentVisits from './pages/agent/AgentVisits';

// Tenant pages
import TenantDashboard from './pages/tenant/TenantDashboard';
import Applications from './pages/tenant/Applications';
import Maintenance from './pages/tenant/Maintenance';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminProperties from './pages/admin/AdminProperties';
import AdminReports from './pages/admin/AdminReports';

const SELLER_ROLES = ['SELLER', 'OWNER'];
const AGENT_ROLES = ['AGENT'];
const TENANT_ROLES = ['BUYER', 'TENANT'];
const ADMIN_ROLES = ['ADMIN'];

export default function App() {
  return (
    <AuthProvider>
      <CompareProvider>
        <FavoritesProvider>
          <Router>
            <Routes>
              {/* Public routes */}
              <Route element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="search" element={<SearchResults />} />
                <Route path="property/:id" element={<PropertyDetail />} />
                <Route path="compare" element={<Compare />} />
                <Route path="agents" element={<AgentsPage />} />

                {/* Auth-required public routes */}
                <Route
                  path="saved"
                  element={
                    <ProtectedRoute>
                      <SavedProperties />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
              </Route>

              {/* Auth pages (no layout) */}
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />

              {/* Seller dashboard */}
              <Route
                path="seller"
                element={
                  <ProtectedRoute roles={[...SELLER_ROLES, ...ADMIN_ROLES]}>
                    <DashboardLayout role="seller" />
                  </ProtectedRoute>
                }
              >
                <Route index element={<SellerDashboard />} />
                <Route path="properties" element={<SellerProperties />} />
                <Route path="create" element={<CreateProperty />} />
                <Route path="edit/:id" element={<EditProperty />} />
              </Route>

              {/* Shortcut for creating property from navbar */}
              <Route
                path="seller/create"
                element={
                  <ProtectedRoute roles={[...SELLER_ROLES, ...ADMIN_ROLES]}>
                    <DashboardLayout role="seller" />
                  </ProtectedRoute>
                }
              >
                <Route index element={<CreateProperty />} />
              </Route>

              {/* Agent dashboard */}
              <Route
                path="agent"
                element={
                  <ProtectedRoute roles={[...AGENT_ROLES, ...ADMIN_ROLES]}>
                    <DashboardLayout role="agent" />
                  </ProtectedRoute>
                }
              >
                <Route index element={<AgentDashboard />} />
                <Route path="leads" element={<AgentLeads />} />
                <Route path="visits" element={<AgentVisits />} />
              </Route>

              {/* Tenant/Buyer dashboard */}
              <Route
                path="tenant"
                element={
                  <ProtectedRoute roles={[...TENANT_ROLES, ...ADMIN_ROLES]}>
                    <DashboardLayout role="tenant" />
                  </ProtectedRoute>
                }
              >
                <Route index element={<TenantDashboard />} />
                <Route path="applications" element={<Applications />} />
                <Route path="maintenance" element={<Maintenance />} />
              </Route>

              {/* Admin dashboard */}
              <Route
                path="admin"
                element={
                  <ProtectedRoute roles={ADMIN_ROLES}>
                    <DashboardLayout role="admin" />
                  </ProtectedRoute>
                }
              >
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="properties" element={<AdminProperties />} />
                <Route path="reports" element={<AdminReports />} />
              </Route>

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3500,
                style: {
                  fontSize: '14px',
                  borderRadius: '10px',
                  maxWidth: '350px',
                },
              }}
            />
          </Router>
        </FavoritesProvider>
      </CompareProvider>
    </AuthProvider>
  );
}
