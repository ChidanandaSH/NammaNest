# NammaNest (ನಮ್ಮನೆಸ್ಟ್) — Bengaluru Real Estate & Rental Platform

A modern, full-stack real-estate and rental marketplace built specifically for Bengaluru, Karnataka, India. Features interactive Mapbox GL maps, verified properties, role-based dashboards, EMI calculation, and inquiry pipelines.

---

## 🌟 Features & Highlights

- **Mapbox GL JS Maps**:
  - Bengaluru center view (`12.9716° N, 77.5946° E`) with custom price-bubble markers in ₹ Lakhs & Crores.
  - Interactive styles: Streets, Satellite, Light layers.
  - Fullscreen, Geolocation, and Navigation controls.
  - Draggable pin location picker for property listing.
  - Dynamic bounding box search (`/api/properties/map/?north=&south=&east=&west=`).

- **Bengaluru Localities & Neighborhoods**:
  - Seeded with 15 major Bengaluru tech & residential corridors: Whitefield, Koramangala, Indiranagar, HSR Layout, Electronic City, Bellandur, Hebbal, Marathahalli, JP Nagar, Sarjapur Road, etc.

- **Indian Real Estate & Financial Standards**:
  - Prices formatted in ₹ Lakhs (L) and Crores (Cr).
  - Monthly rent and security deposits for tenants.
  - Built-in Reducing-Balance EMI Calculator with interactive tenure & interest rate sliders.
  - Direct WhatsApp Enquiry link prefilled with property title and reference ID.

- **Multi-Role Workflows & Dashboards**:
  - **Buyer / Tenant**: Search with filters (BHK, Rent/Sale, Furnishing, Price range), map view, property detail, 3-way property comparison table, saved favorites.
  - **Seller / Owner**: Manage listings, activate/pause, view lead analytics, list new properties with interactive Mapbox pin picker.
  - **Agent**: Client CRM pipeline, status transitions (New → Contacted → Qualified → Site Visit → Closed), notes panel, site visit scheduler.
  - **Admin**: Platform metrics overview, property approval queue (Approve/Reject), user management with role filtering.

---

## 🚀 Quick Start

### 1. Backend (Django 4.2 + DRF)

```powershell
cd nammanest\backend

# Activate virtual environment
.\venv\Scripts\activate

# Install dependencies (already installed)
pip install -r requirements.txt

# Run migrations (already applied)
python manage.py migrate

# Seed 20+ properties across Bengaluru
python manage.py seed_data

# Start server
python manage.py runserver 8000
```
- **API Base URL**: `http://localhost:8000/api/`
- **Django Admin**: `http://localhost:8000/admin/`

### 2. Frontend (React 18 + Vite + Tailwind CSS + Mapbox GL)

```powershell
cd nammanest\frontend

# Install dependencies
npm install

# Start Vite dev server
npm run dev
```
- **Web App**: `http://localhost:5173/`

---

## 🔑 Demo Credentials

All demo users share the password: `Demo@1234`

| Role | Email | Password | Dashboard URL |
|------|-------|----------|---------------|
| **Admin** | `admin@demo.com` | `Demo@1234` | `/admin` |
| **Agent** | `agent@demo.com` | `Demo@1234` | `/agent` |
| **Seller / Owner** | `seller@demo.com` | `Demo@1234` | `/seller` |
| **Buyer** | `buyer@demo.com` | `Demo@1234` | `/` |
| **Tenant** | `tenant@demo.com` | `Demo@1234` | `/tenant` |

---

## 📡 API Endpoints Summary

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register/` | `POST` | User registration with role selection |
| `/api/auth/login/` | `POST` | JWT login (returns access & refresh tokens) |
| `/api/auth/profile/` | `GET/PATCH` | User profile management |
| `/api/auth/change-password/` | `POST` | Password update |
| `/api/properties/` | `GET/POST` | Property listings & creation |
| `/api/properties/<id>/` | `GET/PATCH/DELETE` | Property details & management |
| `/api/properties/map/` | `GET` | Bounding-box map markers |
| `/api/properties/<id>/similar/` | `GET` | Up to 4 similar properties |
| `/api/properties/<id>/images/` | `POST/DELETE` | Property image management |
| `/api/localities/` | `GET` | Bengaluru localities with GPS coordinates |
| `/api/favorites/` | `GET/POST/DELETE` | User saved properties |
| `/api/inquiries/` | `GET/POST` | Buyer/tenant property inquiries |
| `/api/visits/` | `GET/POST/PATCH` | Site visit bookings |
| `/api/leads/` | `GET/POST/PATCH` | Agent CRM lead pipeline |
| `/api/notifications/` | `GET` | User alerts & updates |
| `/api/notifications/mark-all-read/` | `POST` | Bulk mark notifications as read |
| `/api/rentals/applications/` | `GET/POST` | Tenant rental applications |
| `/api/rentals/maintenance/` | `GET/POST` | Tenant maintenance tickets |
| `/api/reviews/agents/` | `GET` | Verified agents directory |
| `/api/analytics/seller/` | `GET` | Seller views & enquiry statistics |
| `/api/analytics/agent/` | `GET` | Agent pipeline statistics |
| `/api/admin/users/` | `GET` | Admin user directory & management |
| `/api/admin/properties/` | `GET/PATCH` | Admin property approvals |
| `/api/admin/analytics/` | `GET` | Platform-wide analytics |

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite 5, Tailwind CSS 3, Mapbox GL JS 3, React Map GL 7, React Router 6, Axios, Heroicons.
- **Backend**: Python 3.12, Django 4.2 LTS, Django REST Framework 3.15, SimpleJWT, Django-Filter, SQLite (PostgreSQL ready).
- **Maps**: Mapbox GL JS with satellite, street, and light styles + custom HTML markers.
