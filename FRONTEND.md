# Lincy Eyebrows Beauty - Frontend Documentation

## 📋 Tổng Quan

Frontend của Lincy Eyebrows Beauty được xây dựng với **React 18+** hoặc **Next.js 14+**, sử dụng **Tailwind CSS** cho styling. Trang web được thiết kế theo hướng sang trọng, tối ưu hóa SEO, và responsive trên mọi thiết bị.

---

## 🛠️ Tech Stack

### Core Technologies
- **Framework**: React 18+ hoặc Next.js 14+ (TypeScript)
- **Styling**: Tailwind CSS v3+, SASS (optional)
- **State Management**: Redux Toolkit hoặc Zustand
- **Routing**: React Router v6 (React) / Next.js built-in router
- **HTTP Client**: Axios
- **Form Management**: React Hook Form + Zod validation
- **UI Components**: shadcn/ui, Radix UI, Headless UI

### Additional Libraries
- **Animation**: Framer Motion, AOS (Animate on Scroll)
- **Image Optimization**: Next/Image hoặc react-image-lazy-loading
- **Icons**: Heroicons, React Icons
- **Date & Time**: Day.js hoặc date-fns
- **PDF**: react-pdf (nếu cần xuất PDF)
- **Charts**: Recharts (cho analytics admin)
- **Toast/Notifications**: React Hot Toast, Sonner
- **Modal/Dialog**: Radix UI Dialog, Headless UI Dialog

---

## 📁 Project Structure

```
frontend/
├── public/
│   ├── images/
│   ├── icons/
│   ├── fonts/
│   └── favicon.ico
│
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Sidebar.tsx (Admin)
│   │   │   └── LayoutWrapper.tsx
│   │   │
│   │   ├── Common/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Loading.tsx
│   │   │   ├── ScrollToTop.tsx
│   │   │   └── PageTransition.tsx
│   │   │
│   │   ├── Home/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ServicesHighlight.tsx
│   │   │   ├── TestimonialSection.tsx
│   │   │   ├── PromotionBanner.tsx
│   │   │   ├── BookingCTA.tsx
│   │   │   └── GallerySlider.tsx
│   │   │
│   │   ├── Services/
│   │   │   ├── ServiceCard.tsx
│   │   │   ├── ServiceDetail.tsx
│   │   │   ├── PricingTable.tsx
│   │   │   ├── ProcessTimeline.tsx
│   │   │   └── FAQSection.tsx
│   │   │
│   │   ├── Booking/
│   │   │   ├── BookingForm.tsx
│   │   │   ├── ServiceSelector.tsx
│   │   │   ├── DateTimePicker.tsx
│   │   │   ├── BookingConfirmation.tsx
│   │   │   └── BookingHistory.tsx
│   │   │
│   │   ├── Auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── RegisterForm.tsx
│   │   │   ├── ForgotPasswordForm.tsx
│   │   │   ├── ResetPasswordForm.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   │
│   │   ├── Membership/
│   │   │   ├── MembershipCard.tsx
│   │   │   ├── MembershipBenefits.tsx
│   │   │   └── RegisterMembership.tsx
│   │   │
│   │   └── Admin/
│   │       ├── Dashboard.tsx
│   │       ├── ServiceManagement.tsx
│   │       ├── CustomerManagement.tsx
│   │       ├── BookingManagement.tsx
│   │       ├── ReportsPanel.tsx
│   │       └── SettingsPanel.tsx
│   │
│   ├── pages/ (hoặc app/ nếu dùng Next.js)
│   │   ├── index.tsx (Home)
│   │   ├── services/
│   │   │   ├── index.tsx
│   │   │   └── [id].tsx
│   │   ├── booking/
│   │   │   ├── index.tsx
│   │   │   ├── confirmation.tsx
│   │   │   └── history.tsx
│   │   ├── auth/
│   │   │   ├── login.tsx
│   │   │   ├── register.tsx
│   │   │   ├── forgot-password.tsx
│   │   │   └── reset-password.tsx
│   │   ├── membership/
│   │   │   └── index.tsx
│   │   ├── profile/
│   │   │   └── index.tsx
│   │   ├── admin/
│   │   │   ├── dashboard.tsx
│   │   │   ├── services.tsx
│   │   │   ├── customers.tsx
│   │   │   ├── bookings.tsx
│   │   │   └── reports.tsx
│   │   ├── 404.tsx
│   │   └── _document.tsx (Next.js)
│   │
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useBooking.ts
│   │   ├── useFetch.ts
│   │   ├── useLocalStorage.ts
│   │   ├── useDebounce.ts
│   │   └── useResponsive.ts
│   │
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   ├── ThemeContext.tsx
│   │   └── NotificationContext.tsx
│   │
│   ├── store/
│   │   ├── authSlice.ts
│   │   ├── bookingSlice.ts
│   │   ├── servicesSlice.ts
│   │   ├── userSlice.ts
│   │   └── store.ts
│   │
│   ├── api/
│   │   ├── auth.ts
│   │   ├── services.ts
│   │   ├── bookings.ts
│   │   ├── users.ts
│   │   ├── memberships.ts
│   │   └── axiosInstance.ts
│   │
│   ├── types/
│   │   ├── auth.ts
│   │   ├── service.ts
│   │   ├── booking.ts
│   │   ├── user.ts
│   │   ├── membership.ts
│   │   └── api.ts
│   │
│   ├── utils/
│   │   ├── constants.ts
│   │   ├── helpers.ts
│   │   ├── validators.ts
│   │   ├── formatters.ts
│   │   ├── dateUtils.ts
│   │   └── seoUtils.ts
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   ├── tailwind.css
│   │   ├── variables.css (CSS variables cho theme)
│   │   └── animations.css
│   │
│   ├── assets/
│   │   ├── images/
│   │   ├── svgs/
│   │   ├── videos/
│   │   └── fonts/
│   │
│   └── App.tsx (hoặc layout.tsx nếu Next.js)
│
├── .env.example
├── .env.local
├── .eslintrc.json
├── .prettierrc.json
├── tailwind.config.js
├── tsconfig.json
├── next.config.js (nếu Next.js)
├── vite.config.ts (nếu Vite)
└── package.json
```

---

## 🎨 Design System & Styling

### Color Palette
```css
/* Brand Colors */
--color-primary-gold: #D4A574;
--color-primary-rosegold: #C9935E;
--color-primary-dark: #8B6F47;
--color-primary-darker: #6B4423;

/* Neutral Colors */
--color-bg-light: #F5F1E8;
--color-bg-lighter: #FBF8F3;
--color-bg-white: #FFFFFF;
--color-text-dark: #3D2817;
--color-text-medium: #6B4423;
--color-text-light: #9B8B7E;

/* Status Colors */
--color-success: #10B981;
--color-warning: #F59E0B;
--color-error: #EF4444;
--color-info: #3B82F6;
```

### Typography
```css
/* Font Families */
--font-serif: "Playfair Display", "Cormorant", serif;
--font-sans: "Poppins", "Lato", "Inter", sans-serif;
--font-mono: "Courier New", monospace;

/* Font Sizes & Weights */
--heading-h1: 3.5rem (56px), weight 700;
--heading-h2: 2.8rem (44px), weight 700;
--heading-h3: 2rem (32px), weight 600;
--heading-h4: 1.5rem (24px), weight 600;
--body-large: 1.125rem (18px), weight 400;
--body-normal: 1rem (16px), weight 400;
--body-small: 0.875rem (14px), weight 400;
--label: 0.75rem (12px), weight 500;
```

### Tailwind Configuration
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        gold: { 50: '#FDFBF7', 500: '#D4A574', 900: '#6B4423' },
        warm: { 50: '#FBF8F3', 500: '#F5F1E8', 900: '#3D2817' },
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Poppins', 'sans-serif'],
      },
      spacing: {
        gutter: '1.5rem',
        'gutter-lg': '2rem',
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-in-out',
        slideUp: 'slideUp 0.6s ease-out',
      },
    },
  },
}
```

---

## 🔑 Key Pages & Components

### 1. **Home Page** (`/`)
**Layout**: Single page with multiple sections
- Hero section: Stunning banner image, tagline
- Services showcase: 4-6 main services with icons
- Promotion banner: Current promotions/discounts
- Testimonials carousel: Customer reviews
- Booking CTA: Prominent button
- FAQ section: Common questions
- Newsletter signup: Email subscription

**SEO Optimization**:
- Meta title: "Lincy Eyebrows Beauty - Phun Xăm Thẩm Mỹ Cao Cấp Hà Nội"
- Meta description: Compelling description ~160 chars
- H1: Main brand message
- Schema.org: LocalBusiness, Organization

### 2. **Services Page** (`/services`)
**Features**:
- Service grid/list view toggle
- Service cards with images, descriptions, prices
- Filter by category (Lông mày, Môi, Mí, Tái tạo)
- Service detail modal/page
- Before/after gallery
- Pricing table for each service
- Process timeline
- Testimonials for each service
- Related services recommendation

**SEO**:
- Dynamic meta tags per service
- Schema.org Service markup
- Breadcrumb navigation

### 3. **Booking Page** (`/booking`)
**Flow**:
1. Select Service (Service selector component)
2. Choose Date & Time (Calendar picker)
3. Customer Info Form (Name, Phone, Email, Notes)
4. Review & Confirm
5. Payment (if applicable)
6. Confirmation page with booking reference

**Features**:
- Real-time availability check
- Promotion code input
- Terms & conditions checkbox
- Confirmation email notification
- Booking history tab
- Cancel/Reschedule booking options

### 4. **Authentication Pages** (`/auth`)
**Login** (`/auth/login`):
- Email/Phone & Password form
- Remember me checkbox
- "Forgot password?" link
- "Register new account" link
- Social login buttons (optional)

**Register** (`/auth/register`):
- Full name, Email, Phone, Password
- Confirm password
- Terms & conditions agreement
- Email verification step
- Success message with auto-redirect

**Forgot Password** (`/auth/forgot-password`):
- Email input
- Submit button
- Confirmation message

**Reset Password** (`/auth/reset-password`):
- New password & confirm password
- Password strength indicator
- Success notification

### 5. **Membership Page** (`/membership`)
**Content**:
- Membership benefits explanation
- Tier comparison table
- Feature highlights
- Registration form
- Current member status (if logged in)
- Renewal/upgrade options

### 6. **User Profile** (`/profile`)
**Sections**:
- Personal information
- Booking history with status
- Membership info
- Promotional vouchers
- Preferences
- Password change
- Account deactivation option

### 7. **Admin Dashboard** (`/admin`)
**Key Sections**:
- Dashboard overview (KPIs, charts)
- Service management (CRUD)
- Customer management (List, search, filter)
- Booking calendar & management
- Reports & analytics
- Promotion codes management
- Settings & configuration

---

## 🔐 Authentication & Authorization

### Flow
1. User registers → Email verification → Confirmation
2. User logs in → JWT token stored (localStorage + cookies)
3. Protected routes check token → Redirect if invalid
4. Auto-logout on token expiry
5. Refresh token mechanism for session persistence

### Implementation
```typescript
// protectedRoute.tsx
const ProtectedRoute = ({ children, requiredRole }: Props) => {
  const { isAuthenticated, user } = useAuth();
  
  if (!isAuthenticated) return <Navigate to="/auth/login" />;
  if (requiredRole && !user?.roles.includes(requiredRole)) 
    return <Navigate to="/" />;
  
  return children;
}
```

---

## 🎯 State Management (Redux Toolkit)

### Store Structure
```typescript
// store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import bookingReducer from './bookingSlice';
import servicesReducer from './servicesSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    booking: bookingReducer,
    services: servicesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

### Example Slices
- **authSlice**: User login state, token, user data
- **bookingSlice**: Current booking form state, history
- **servicesSlice**: Services list, filters, selected service
- **userSlice**: User profile data, preferences

---

## 📡 API Integration

### Axios Instance
```typescript
// api/axiosInstance.ts
const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  timeout: 10000,
});

// Request interceptor - add token
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor - handle 401, refresh token
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Trigger refresh token or redirect to login
    }
    return Promise.reject(error);
  }
);
```

### API Services
```typescript
// api/services.ts
export const authAPI = {
  login: (email: string, password: string) =>
    axiosInstance.post('/auth/login', { email, password }),
  register: (data: RegisterData) =>
    axiosInstance.post('/auth/register', data),
  logout: () => axiosInstance.post('/auth/logout'),
};

export const bookingAPI = {
  getAvailability: (serviceId: string, date: string) =>
    axiosInstance.get(`/bookings/availability`, { params: { serviceId, date } }),
  createBooking: (data: BookingData) =>
    axiosInstance.post('/bookings', data),
  getBookingHistory: () =>
    axiosInstance.get('/bookings/history'),
};

export const servicesAPI = {
  getAllServices: () =>
    axiosInstance.get('/services'),
  getServiceById: (id: string) =>
    axiosInstance.get(`/services/${id}`),
};
```

---

## 🎬 Animations & Interactions

### Framer Motion Examples
```typescript
// Fade in on scroll
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.1 }}
  viewport={{ once: true, margin: "-100px" }}
>
  Content
</motion.div>

// Hover effects
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click Me
</motion.button>
```

### CSS Animations
```css
/* Smooth page transitions */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
```

---

## ♿ Accessibility (a11y)

### Standards
- WCAG 2.1 Level AA compliance
- ARIA labels for interactive elements
- Semantic HTML structure
- Keyboard navigation support
- Color contrast ratios ≥ 4.5:1

### Implementation
```typescript
// Example: Accessible button
<button
  aria-label="Book an appointment"
  aria-pressed={isActive}
  role="button"
  onClick={handleClick}
>
  Book Now
</button>

// Example: Form inputs
<label htmlFor="email">Email Address</label>
<input
  id="email"
  type="email"
  aria-required="true"
  aria-describedby="email-hint"
/>
<span id="email-hint">We'll never share your email</span>
```

---

## 📊 SEO Optimization

### Meta Tags & Headers
```typescript
// seoUtils.ts
export const setPageMeta = (title: string, description: string, image?: string) => {
  document.title = title;
  setMetaTag('description', description);
  setMetaTag('og:title', title);
  setMetaTag('og:description', description);
  if (image) setMetaTag('og:image', image);
  setMetaTag('og:type', 'website');
};
```

### Structured Data (JSON-LD)
```typescript
export const generateSchema = (type: 'Organization' | 'LocalBusiness' | 'Service') => {
  if (type === 'LocalBusiness') {
    return {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Lincy Eyebrows Beauty",
      "address": { ... },
      "telephone": "+84389383122",
      "url": "https://lincyeyebrows.vn",
      "openingHoursSpecification": [ ... ],
    };
  }
};
```

### Performance Metrics
- Lighthouse Score: 90+
- FCP < 1.5s
- LCP < 2.5s
- CLS < 0.1

---

## 📱 Responsive Design

### Breakpoints
```css
Mobile: 320px - 639px
Tablet: 640px - 1023px
Desktop: 1024px - 1279px
Large Desktop: 1280px+
```

### Mobile Considerations
- Touch-friendly buttons (min 44x44px)
- Vertical scrolling priority
- Simplified navigation (hamburger menu)
- Readable font sizes (≥16px)
- Adequate spacing between interactive elements

---

## 🔄 Build & Deployment

### Development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

### Production Build
```bash
npm run build
npm start

# Or with Next.js
npm run build
npm start
```

### Environment Variables
```env
REACT_APP_API_URL=https://api.lincyeyebrows.vn
REACT_APP_GOOGLE_ANALYTICS_ID=G-XXXXXXXX
REACT_APP_FACEBOOK_PIXEL_ID=XXXXXXXXX
REACT_APP_CLOUDINARY_NAME=your_cloudinary_name
REACT_APP_ENVIRONMENT=production
```

---

## 🧪 Testing

### Unit Tests (Jest + React Testing Library)
```typescript
describe('BookingForm', () => {
  it('should submit form with valid data', () => {
    render(<BookingForm />);
    const submitBtn = screen.getByRole('button', { name: /submit/i });
    expect(submitBtn).toBeInTheDocument();
  });
});
```

### E2E Tests (Cypress)
```javascript
describe('Booking Flow', () => {
  it('should complete booking successfully', () => {
    cy.visit('/booking');
    cy.get('[data-testid=service-selector]').click();
    cy.get('[data-testid=date-picker]').type('2024-06-15');
    cy.get('[data-testid=submit-btn]').click();
    cy.contains('Booking Confirmed');
  });
});
```

---

## 📦 Dependencies

### Core
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "typescript": "^5.0.0"
}
```

### Styling & UI
```json
{
  "tailwindcss": "^3.3.0",
  "@headlessui/react": "^1.7.0",
  "framer-motion": "^10.0.0"
}
```

### State & Data
```json
{
  "@reduxjs/toolkit": "^1.9.0",
  "react-redux": "^8.1.0",
  "axios": "^1.4.0",
  "react-hook-form": "^7.45.0",
  "zod": "^3.22.0"
}
```

---

## 🚀 Performance Optimization Tips

1. **Code Splitting**: Use React.lazy() for route-based code splitting
2. **Image Optimization**: Use Next/Image or lazy-load with placeholder
3. **Memoization**: Use React.memo(), useMemo(), useCallback()
4. **Bundle Analysis**: Use webpack-bundle-analyzer
5. **Caching**: Implement HTTP caching headers
6. **CDN**: Serve static assets from CDN

---

## 📚 Best Practices

1. **Component Structure**: One component per file, clear naming
2. **Naming Conventions**: camelCase for variables/functions, PascalCase for components
3. **Comments & Documentation**: Document complex logic
4. **Error Handling**: Try-catch blocks, error boundaries
5. **Logging**: Use console.log for debugging, remove in production
6. **Git Commits**: Meaningful commit messages, frequent commits
7. **Code Review**: Peer review before merging to main

---

## 🔗 Related Documentation

- [Backend Documentation](./BACKEND.md)
- [Installation Guide](./INSTALLATION.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [API Documentation](./docs/API_DOCUMENTATION.md)

---

**Last Updated**: May 2024  
**Frontend Version**: 1.0  
**Maintainer**: Frontend Team
