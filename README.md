# Nexora CRM Dashboard

A modern, production-ready CRM dashboard built with React + Vite. Designed to look and feel like a real SaaS product — inspired by HubSpot, Salesforce, Linear, Stripe Dashboard, and Vercel Dashboard.

---

## ✨ Features

- 🔐 **Authentication** — Login page with form validation (Zod + React Hook Form), protected routes, guest route guards
- 📊 **Dashboard** — KPI stat cards, animated bar chart, recent activity feed, recent customers panel
- 👥 **Customers** — Full data table with search, pagination, status badges, add-customer modal
- 🏢 **Employees** — Team directory with department filter chips, roles, joined dates
- ✅ **Tasks** — Kanban-style task list with filter tabs, mark-done, delete, priority/status badges
- 📈 **Reports** — Gradient KPI cards, sales pipeline funnel with animated bars, multi-chart layout, CSV/PDF export buttons
- ⚙️ **Settings** — Tabbed settings panel: Profile (form validation), Notifications (toggles), Appearance (theme picker), Security (password + danger zone)
- 🌙 **Dark Mode** — Full dark mode with system-level toggle, persisted to localStorage
- 🔔 **Notifications Dropdown** — Unread badge, notification list
- 👤 **Profile Dropdown** — Avatar, name, settings link, logout
- 📱 **Responsive** — Mobile-first sidebar with overlay, stacked layouts on small screens
- 🎨 **Polished UI** — Smooth Framer Motion animations, soft shadows, hover states, rounded corners, Inter font

---

## 🚀 Installation

```bash
# 1. Clone / extract the project
cd crm-dashboard

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

**Demo credentials:**
- Email: `demo@nexora.io`
- Password: `password` (any non-empty string works in mock mode)

---

## 📁 Project Structure

```
src/
├── assets/                  # Static assets (images, icons)
├── components/
│   ├── ui/                  # Reusable primitives: Button, Input, Badge, Modal, Spinner, EmptyState
│   ├── layout/              # Sidebar, Navbar, SearchBar, NotificationsDropdown, ProfileDropdown
│   ├── dashboard/           # StatCard, ChartPlaceholder, ActivityFeed, RecentCustomers
│   └── table/               # DataTable, Pagination
├── context/
│   ├── AuthContext.jsx      # Auth state + login/logout helpers
│   └── ThemeContext.jsx     # Dark/light mode state + localStorage sync
├── data/                    # Mock data: customers, employees, tasks, activity
├── hooks/
│   ├── useDebounce.js       # Debounced search input
│   └── usePagination.js     # Pagination logic
├── layouts/
│   ├── MainLayout.jsx       # Sidebar + Navbar shell for protected pages
│   └── AuthLayout.jsx       # Centered layout with brand panel for auth pages
├── pages/
│   ├── Dashboard.jsx
│   ├── Customers.jsx
│   ├── Employees.jsx
│   ├── Tasks.jsx
│   ├── Reports.jsx
│   ├── Settings.jsx
│   ├── Login.jsx
│   └── NotFound.jsx
├── routes/
│   ├── AppRoutes.jsx        # Central route tree
│   ├── ProtectedRoute.jsx   # Redirects unauthenticated users to /login
│   └── GuestRoute.jsx       # Redirects authenticated users away from /login
├── services/
│   ├── api.js               # Axios instance with auth interceptors
│   └── customerService.js   # API calls with mock fallback
├── styles/
│   └── index.css            # Tailwind base + custom component classes
├── utils/
│   └── helpers.js           # formatCurrency, formatDate, classNames, getInitials
├── constants/
│   └── navigation.js        # Nav links + status/priority color maps
├── App.jsx
└── main.jsx
```

---

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `react` + `react-dom` | UI framework |
| `vite` + `@vitejs/plugin-react` | Build tool + HMR |
| `react-router-dom` | Client-side routing |
| `tailwindcss` | Utility-first CSS |
| `framer-motion` | Animations and transitions |
| `react-hook-form` | Form state management |
| `zod` + `@hookform/resolvers` | Schema validation |
| `axios` | HTTP client (pre-wired for Spring Boot) |
| `react-icons` | Icon library (Heroicons 2 via `hi2`) |

---

## 🛠 Available Scripts

```bash
npm run dev       # Start development server on :5173
npm run build     # Production build → /dist
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

---

## 🔌 Connecting to Spring Boot

The project is pre-wired for a Spring Boot backend. Steps:

1. Set your API base URL in `.env`:
   ```
   VITE_API_URL=http://localhost:8080/api
   ```
2. Update `src/services/api.js` if you need custom headers (the `Authorization: Bearer <token>` interceptor is already in place).
3. Replace the `try/catch` mock fallbacks in `src/services/customerService.js` with real endpoint calls — all functions already call the correct REST paths (`GET /customers`, `GET /customers/:id`, etc.).
4. Update `AuthContext.jsx` to call your `/api/auth/login` endpoint and store the JWT token returned.

---

## 🔮 Future Improvements

- [ ] Connect all pages to real Spring Boot REST endpoints
- [ ] Add real chart library (Recharts / Chart.js) to replace CSS bar placeholders
- [ ] Customer detail / profile page
- [ ] Deal / opportunity pipeline (Kanban drag-and-drop)
- [ ] Role-based access control (Admin vs Sales rep views)
- [ ] Real-time notifications via WebSocket / Server-Sent Events
- [ ] Email integration (compose + send from CRM)
- [ ] Data export (CSV, PDF) with real backend
- [ ] Unit tests (Vitest + Testing Library)
- [ ] E2E tests (Playwright)
- [ ] i18n / multi-language support
- [ ] Mobile app (React Native)

---

## 📝 GitHub Description

> Modern, production-ready CRM dashboard built with React 18, Vite, Tailwind CSS, Framer Motion, and React Router. Features authentication, dark mode, customer/employee/task management, reports, and settings — pre-wired for a Spring Boot backend.

---

## 🔖 First Commit Message

```
feat: initial commit — Nexora CRM Dashboard

- Full project scaffold: React 18 + Vite + Tailwind CSS + Framer Motion
- Pages: Dashboard, Customers, Employees, Tasks, Reports, Settings, Login, 404
- Auth: login form (Zod validation), protected routes, guest guards, localStorage persistence
- UI: reusable Button, Input, Badge, Modal, Spinner, EmptyState, DataTable, Pagination
- Layout: responsive sidebar with mobile overlay, sticky navbar, dark mode toggle
- Dropdowns: notifications (unread badge), profile (logout)
- Mock data + service layer with Axios (Spring Boot-ready)
- Dark mode: full Tailwind dark class support, persisted to localStorage
```
