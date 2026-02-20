# 🎨 FIXON UI Components Documentation

## Brand Guidelines

### Color Palette
```javascript
// Tailwind Config
colors: {
  'fixon-red': '#E63946',
  'fixon-orange': '#F77F00',
  'fixon-dark': '#2B2D42',
  'fixon-light': '#F8F9FA',
}
```

### Gradients
```css
/* Primary Gradient */
.bg-fixon-gradient {
  background: linear-gradient(135deg, #E63946 0%, #F77F00 100%);
}

/* Text Gradient */
.gradient-text {
  background: linear-gradient(135deg, #E63946 0%, #F77F00 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

### Glassmorphism
```css
/* Light Glass */
.glass-effect {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* Dark Glass */
.glass-effect-dark {
  background: rgba(43, 45, 66, 0.7);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Shadows
```css
/* Glow Effect */
.shadow-fixon-glow {
  box-shadow: 0 0 30px rgba(247, 127, 0, 0.3);
}

/* Card Shadow */
.shadow-fixon-card {
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
}
```

## 📦 Component Library

### 1. Navbar Component
**File**: `components/Navbar.tsx`

**Features**:
- Sticky positioning with scroll effect
- Transparent → Solid background transition
- Mobile responsive menu
- Animated underlines on hover
- Gradient CTA button

**Usage**:
```jsx
import Navbar from '@/components/Navbar'

<Navbar />
```

### 2. Hero Carousel
**File**: `components/HeroCarousel.tsx`

**Features**:
- Auto-playing carousel (5s interval)
- 6 service slides
- Dark gradient overlay
- Navigation buttons
- Dot indicators
- Smooth fade transitions

**Slides**:
1. AC Repair & Service
2. House Maintenance
3. Plumbing Services
4. Electrical Services
5. Washing Machine Repair
6. Refrigerator Repair

**Usage**:
```jsx
import HeroCarousel from '@/components/HeroCarousel'

<HeroCarousel />
```

### 3. Floating Booking Card
**File**: `components/FloatingBookingCard.tsx`

**Features**:
- Glassmorphism design
- Positioned absolutely over hero
- Scale-in animation on load
- Form inputs with focus states
- Gradient button

**Form Fields**:
- Service selector
- Machine type
- Service type
- Date picker
- Time slot
- Book Now button

**Usage**:
```jsx
import FloatingBookingCard from '@/components/FloatingBookingCard'

<div className="relative">
  <HeroCarousel />
  <FloatingBookingCard />
</div>
```

### 4. Services Section
**File**: `components/ServicesSection.tsx`

**Features**:
- 8 service cards in grid
- Glassmorphism cards
- Gradient icons
- Hover lift animation
- Glow border on hover

**Services**:
1. AC Repair (Blue-Cyan gradient)
2. Refrigerator (Purple-Pink gradient)
3. Washing Machine (Green-Emerald gradient)
4. Microwave (Orange-Red gradient)
5. Plumbing (Indigo-Blue gradient)
6. Electrical (Yellow-Orange gradient)
7. Painting (Pink-Rose gradient)
8. Carpentry (Amber-Orange gradient)

**Usage**:
```jsx
import ServicesSection from '@/components/ServicesSection'

<ServicesSection />
```

### 5. How It Works
**File**: `components/HowItWorks.tsx`

**Features**:
- 3-step timeline
- Animated connectors
- Gradient icons
- Number badges
- Scroll reveal animation

**Steps**:
1. Choose Service (Search icon)
2. Pick Schedule (Calendar icon)
3. Technician Visits (UserCheck icon)

**Usage**:
```jsx
import HowItWorks from '@/components/HowItWorks'

<HowItWorks />
```

### 6. Customer Reviews
**File**: `components/CustomerReviews.tsx`

**Features**:
- Auto-sliding testimonials (4s interval)
- Star ratings
- Customer avatars
- Service tags
- Gradient background
- Dot indicators

**Reviews** (4 sample reviews included)

**Usage**:
```jsx
import CustomerReviews from '@/components/CustomerReviews'

<CustomerReviews />
```

### 7. Why Choose Us
**File**: `components/WhyChooseUs.tsx`

**Features**:
- 5 feature cards
- Icon animations on hover
- Gradient backgrounds
- Scale animation

**Features**:
1. Verified Professionals (Shield icon)
2. On-Time Service (Clock icon)
3. Affordable Pricing (Dollar icon)
4. Service Warranty (Award icon)
5. 24/7 Support (Headphones icon)

**Usage**:
```jsx
import WhyChooseUs from '@/components/WhyChooseUs'

<WhyChooseUs />
```

### 8. Footer
**File**: `components/Footer.tsx`

**Features**:
- 4-column layout
- Company info with logo
- Service links
- Quick links
- Contact information
- Social media icons
- Newsletter subscription
- Copyright notice

**Usage**:
```jsx
import Footer from '@/components/Footer'

<Footer />
```

## 📄 Page Templates

### Home Page
**File**: `app/page.tsx`

**Sections**:
```jsx
<Navbar />
<HeroCarousel />
<FloatingBookingCard />
<ServicesSection />
<HowItWorks />
<CustomerReviews />
<WhyChooseUs />
<Footer />
```

### Login Page
**File**: `app/login/page.tsx`

**Features**:
- Glassmorphism form
- Email/Mobile input
- Password toggle
- Remember me checkbox
- Forgot password link
- Google login button
- Sign up link

### Signup Page
**File**: `app/signup/page.tsx`

**Features**:
- Full registration form
- Name, Email, Mobile, Password fields
- Password confirmation
- Terms & conditions checkbox
- Create account button
- Login link

### Booking Page
**File**: `app/booking/page.tsx`

**Features**:
- 6-step wizard
- Progress indicator
- Service selection
- Machine type selection
- Service type selection
- Date & time picker
- Address input
- Order summary
- Navigation buttons

### Dashboard Page
**File**: `app/dashboard/page.tsx`

**Features**:
- User profile sidebar
- Quick action cards
- Upcoming bookings list
- Booking history
- Track technician button
- Cancel booking option

## 🎬 Animations

### Framer Motion Variants

**Fade In Up**:
```jsx
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.6 }}
```

**Scale In**:
```jsx
initial={{ scale: 0.8, opacity: 0 }}
animate={{ scale: 1, opacity: 1 }}
transition={{ duration: 0.5 }}
```

**Hover Lift**:
```jsx
whileHover={{ y: -10 }}
```

**Button Press**:
```jsx
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
```

**Slide In**:
```jsx
initial={{ opacity: 0, x: 100 }}
animate={{ opacity: 1, x: 0 }}
exit={{ opacity: 0, x: -100 }}
```

## 🎨 Utility Classes

### Text Styles
```css
.gradient-text          /* Gradient text effect */
.text-fixon-red         /* Primary red */
.text-fixon-orange      /* Primary orange */
.text-fixon-dark        /* Dark charcoal */
```

### Backgrounds
```css
.bg-fixon-gradient      /* Red to orange gradient */
.bg-fixon-light         /* Light grey background */
.glass-effect           /* Light glassmorphism */
.glass-effect-dark      /* Dark glassmorphism */
```

### Effects
```css
.shadow-fixon-glow      /* Orange glow shadow */
.shadow-fixon-card      /* Card shadow */
.hover:shadow-fixon-glow /* Glow on hover */
```

## 📱 Responsive Design

### Breakpoints
```javascript
sm: '640px'   // Mobile landscape
md: '768px'   // Tablet
lg: '1024px'  // Desktop
xl: '1280px'  // Large desktop
```

### Grid Patterns
```jsx
// Mobile: 1 column, Tablet: 2 columns, Desktop: 4 columns
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

// Mobile: 1 column, Desktop: 3 columns
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
```

## 🔧 Customization Tips

### Change Brand Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'fixon-red': '#YOUR_COLOR',
  'fixon-orange': '#YOUR_COLOR',
}
```

### Update Services
Edit service arrays in components:
- `ServicesSection.tsx` - Service cards
- `FloatingBookingCard.tsx` - Service dropdown
- `BookingPage.tsx` - Service selection

### Modify Carousel Slides
Edit `HeroCarousel.tsx`:
```javascript
const slides = [
  {
    id: 1,
    title: 'Your Title',
    subtitle: 'Your Subtitle',
    image: 'image-url',
  },
  // Add more slides...
]
```

### Add New Pages
```bash
mkdir app/your-page
touch app/your-page/page.tsx
```

## 📚 External Resources

### Images (Unsplash)
All placeholder images are from Unsplash:
- Update `next.config.js` to add your image domains
- Replace with your own service images

### Icons (Lucide React)
Import icons:
```jsx
import { IconName } from 'lucide-react'
```

Browse icons: https://lucide.dev

## 🚀 Performance Tips

1. **Image Optimization**: Use Next.js Image component
2. **Code Splitting**: Automatic with Next.js App Router
3. **Lazy Loading**: Components load on scroll
4. **Caching**: Built-in with Next.js
5. **Minification**: Automatic in production build

---

**Happy Building! 🎨**
