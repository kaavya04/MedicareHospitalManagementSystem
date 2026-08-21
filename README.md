# MediCare – Healthcare Appointment Booking Platform

MediCare is a modern, responsive, and trustworthy healthcare appointment booking web application built entirely with **React 19, Vite, JavaScript, JSX, and Tailwind CSS**.

---

## Description

MediCare simplifies patient-doctor connections by offering intuitive doctor discovery, real-time filters by specialty, location, experience, and fees, detailed physician profiles, interactive appointment slot booking with consultation type selection (In-person / Video), and a full-featured appointment management dashboard with local state persistence.

This project is built strictly with **Pure JavaScript + JSX** (`.jsx`, `.js`), with **ZERO TypeScript** files or tsconfig.

---

## Features

- **Doctor Discovery & Search**: Instant search by doctor name, specialty, clinical conditions, or hospital.
- **Multifaceted Filtering & Sorting**: Filter doctors by 6+ specialties, 12+ locations, experience level, consultation fees, and ratings. Sort by Recommended, Highest Rated, Most Experienced, or Lowest Fee.
- **Doctor Profile View**: In-depth doctor qualifications, hospital affiliations, patient reviews, spoken languages, areas of expertise, weekly consulting schedule, and awards.
- **Interactive Booking Wizard**: Select dynamic calendar dates, time slots (Morning, Afternoon, Evening), and consultation types (In-Person vs. Video Consultation) with automated booking ID generation.
- **Appointment Lifecycle Management**: Track Upcoming, Completed, and Cancelled appointments with reason logging and full localStorage persistence.
- **Patient Profile**: Manage contact information, emergency contacts, insurance policies, and blood group details with live state editing.
- **Simulated Authentication**: Responsive login simulation with validation feedback and Google sign-in placeholder.
- **Pastel Design System**: Elegant, eye-friendly soft lavender, mint green, and pastel blue aesthetic with high contrast text for accessibility.
- **100% JavaScript & JSX**: Zero TypeScript, zero tsconfig, clean and native JSX architecture.

---

## Technologies

- **React 19**
- **Vite 6**
- **React Router 7**
- **Tailwind CSS v4**
- **Lucide React** (Icons)
- **Canvas Confetti** (Booking celebration)
- **JSZip** (Project archiving)

---

## Project Structure

```
medicare-healthcare-app/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SpecialtyCard.jsx
│   │   ├── DoctorCard.jsx
│   │   ├── DoctorFilter.jsx
│   │   ├── AppointmentCard.jsx
│   │   ├── TimeSlot.jsx
│   │   ├── BookingSummary.jsx
│   │   ├── Modal.jsx
│   │   ├── Button.jsx
│   │   └── DownloadZipModal.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Doctors.jsx
│   │   ├── DoctorDetails.jsx
│   │   ├── BookAppointment.jsx
│   │   ├── MyAppointments.jsx
│   │   ├── Profile.jsx
│   │   ├── Login.jsx
│   │   └── NotFound.jsx
│   │
│   ├── data/
│   │   ├── doctors.js
│   │   └── appointments.js
│   │
│   ├── utils/
│   │   └── zipService.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

## Installation

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

The application will be accessible at `http://localhost:3000`.

## Production Build

```bash
npm run build
```

The compiled static assets will be outputted to the `dist/` directory.

---

## Deployment

### Vercel
1. Import your GitHub repository to Vercel.
2. Select **Vite** as the framework preset.
3. Keep default build command (`npm run build`) and output directory (`dist`).
4. Click **Deploy**.

### Netlify
1. Connect your repository in Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add a `_redirects` file in `public/_redirects` containing `/* /index.html 200` for client-side routing.

---

## Responsive Design

The application is engineered with a mobile-first philosophy and custom responsive breakpoints:
- **Mobile (320px - 640px)**: Collapsible hamburger menu, full-width touch-friendly appointment cards, single-column booking selector, accessible touch targets (min 44px).
- **Tablet (641px - 1024px)**: 2-column doctor grid, side-by-side filter toggle drawer, compact summary bars.
- **Desktop (1025px+)**: Expanded multi-column layout, sticky booking summaries, and full discoverability filters.

---

## Author

**Kaavya Dharsini**
