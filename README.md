# Fixon - High Quality Service Booking Platform

A premium, modern service booking web application built with Next.js, React, Tailwind CSS, and Framer Motion.

## 🎨 Brand Identity

**Fixon** - High Quality Service

### Color Palette
- **Primary Gradient**: Red (#E63946) → Orange (#F77F00)
- **Background**: Light Grey / Soft White (#F8F9FA)
- **Card Background**: Frosted Glassmorphism
- **Text**: Dark Charcoal (#2B2D42)
- **Accent**: Warm Orange Glow

### Design Features
- Rounded corners UI
- Soft drop shadows
- Glassmorphism effects
- Smooth animations with Framer Motion
- Mobile-first responsive design

## 🚀 Technology Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion 12** - Animations
- **Lucide React** - Icons

## 📦 Features

### Home Page
- ✅ Sticky animated navbar with scroll effects
- ✅ Full-width hero carousel with 6 service slides
- ✅ Floating booking card with glassmorphism
- ✅ Animated services grid (8 services)
- ✅ 3-step "How It Works" timeline
- ✅ Auto-sliding customer testimonials
- ✅ "Why Choose Us" feature cards
- ✅ Comprehensive footer with newsletter

### Authentication
- ✅ Login page with glassmorphism design
- ✅ Signup page with complete form
- ✅ Password visibility toggle
- ✅ Social login UI (Google)

### Booking Flow
- ✅ 6-step booking wizard
- ✅ Service selection
- ✅ Machine type selection
- ✅ Service type selection
- ✅ Date & time slot picker
- ✅ Address input
- ✅ Order summary & confirmation

### Dashboard
- ✅ User profile sidebar
- ✅ Upcoming bookings with status
- ✅ Booking history
- ✅ Track technician feature
- ✅ Cancel booking option
- ✅ Quick action cards

## 🎭 Animations

All animations powered by Framer Motion:
- Page transitions
- Scroll reveal effects
- Card hover animations
- Button click ripples
- Modal animations
- Carousel transitions

## 📱 Responsive Design

Fully responsive across:
- 📱 Mobile devices
- 📱 Tablets
- 💻 Desktop screens

## 🛠 Installation & Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🌐 Development Server

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
fixonn_user_ui/
├── app/
│   ├── page.tsx              # Home page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   ├── login/
│   │   └── page.tsx          # Login page
│   ├── signup/
│   │   └── page.tsx          # Signup page
│   ├── booking/
│   │   └── page.tsx          # Booking flow
│   └── dashboard/
│       └── page.tsx          # User dashboard
├── components/
│   ├── Navbar.tsx
│   ├── HeroCarousel.tsx
│   ├── FloatingBookingCard.tsx
│   ├── ServicesSection.tsx
│   ├── HowItWorks.tsx
│   ├── CustomerReviews.tsx
│   ├── WhyChooseUs.tsx
│   └── Footer.tsx
├── lib/
│   └── utils.ts              # Utility functions
├── public/
│   ├── logo.svg              # Fixon logo
│   └── images/
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🎨 Custom Tailwind Classes

```css
.glass-effect          # Glassmorphism light
.glass-effect-dark     # Glassmorphism dark
.gradient-text         # Gradient text effect
.bg-fixon-gradient     # Primary gradient background
.shadow-fixon-glow     # Orange glow shadow
.shadow-fixon-card     # Card shadow
```

## 🎯 Key Components

### Navbar
- Transparent to solid on scroll
- Mobile responsive menu
- Smooth hover animations

### Hero Carousel
- 6 service slides with auto-play
- Dark gradient overlay
- Navigation controls
- Smooth transitions

### Booking Card
- Glassmorphism design
- Dropdown selectors
- Date & time pickers
- Animated on load

### Services Grid
- 8 service cards
- Icon animations on hover
- Gradient backgrounds
- Lift effect

### Dashboard
- Upcoming bookings
- Booking history
- Track technician
- Cancel options

## 🔥 Services Offered

1. AC Repair
2. Refrigerator Repair
3. Washing Machine
4. Microwave
5. Plumbing
6. Electrical
7. Painting
8. Carpentry

## 📄 Pages

- `/` - Home page
- `/login` - User login
- `/signup` - User registration
- `/booking` - Service booking flow
- `/dashboard` - User dashboard

## 🎨 Design Principles

- **Glassmorphism**: Frosted glass effects for cards
- **Gradient Accents**: Red to orange gradient throughout
- **Smooth Animations**: Framer Motion for all interactions
- **Mobile-First**: Optimized for mobile devices
- **Accessibility**: Semantic HTML and ARIA labels

## 📸 Screenshots

The UI features:
- Premium gradient design
- Smooth page transitions
- Responsive layouts
- Interactive elements
- Modern glassmorphism

## 🤝 Contributing

This is a premium UI project for Fixon service booking platform.

## 📝 License

© 2026 Fixon. All Rights Reserved.

---

**Made with ❤️ for Quality Service**
