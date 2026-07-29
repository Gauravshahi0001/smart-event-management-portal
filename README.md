# Smart Event Management Portal

A premium, production-quality frontend application built with React 18, Vite, React Router DOM, Tailwind CSS, Framer Motion, and React Icons. It is designed to act as a modern SaaS product for discovering, booking, and managing events.

## ✨ Key Features

- **Home Page**: Interactive hero banner, filterable categories, featured events grid, testimonials, statistics, and Call to Actions (CTAs).
- **Events Browsing**: Real-time filters for search queries, categories, price range, and date sorting.
- **Event Details**: Image banners, description card, details sidebar (price, date, availability), and related events suggestion.
- **Mock Authentication**: Full login & registration simulation (pre-configured admin and user accounts included).
- **Booking Flow**: Multi-ticket selection checkout summary, protected routes, and interactive reservation confirmation modals.
- **Booking History**: Real-time status display (Paid, Completed, Cancelled, Upcoming) with active cancellations.
- **Admin Dashboard**: Analytics stats widgets, SVG graphical reports, recent logs feed, and full catalog manager (Add/Edit/Delete listings).
- **Dark Mode**: Fluid, system-integrated dark mode toggle.
- **Production-Ready**: Multi-stage Dockerfile and Nginx configurations optimized for Kubernetes/Jenkins setups.

---

## 🛠️ Technology Stack

- **Framework**: React 18 & Vite
- **Routing**: React Router DOM (v6)
- **Styling**: Tailwind CSS & Glassmorphism
- **Animations**: Framer Motion
- **Icons**: React Icons (Hi2, Fa, Bi)
- **State Management**: React Context API (`AppContext.jsx` with LocalStorage caching)

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Run Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Build for Production
```bash
npm run build
```
The output will be built into the `dist/` folder.

---

## 🐳 Docker Deployment

### Build Image
```bash
docker build -t smart-event-portal .
```

### Run Container
```bash
docker run -d -p 8080:80 smart-event-portal
```
Open `http://localhost:8080` in your browser.

---

## 🔑 Demo Access Credentials

To test the application flows:
- **User Account**: `alex@example.com` / `password123`
- **Admin Account**: `admin@example.com` / `adminpassword`

---

## 👨‍💻 Developer

- **Name**: Gaurav Kumar
- **GitHub**: [https://github.com/](https://github.com/)
- **LinkedIn**: [https://linkedin.com/](https://linkedin.com/)

