# Lincy Eyebrows Beauty Frontend

## 📋 Structured Phase‑Based Checklist

### Phase 1 – Core & Critical (MVP)

| # | Area | Tasks |
|---|------|-------|
| 1 | **Project Bootstrap** | • Create project folder `d:/Spa/Web/frontend`  
• `npm init -y`  
• Install dependencies: `next@14`, `react@18`, `typescript`, `tailwindcss@3`, `shadcn/ui`, `@headlessui/react`, `@heroicons/react`, `@radix-ui/react-slot`, `clsx`, `axios`, `react-hook-form`, `zod`, `@reduxjs/toolkit`, `react-redux`, `framer-motion`, `aos`, `swiper`  
• Add `next.config.js`, `tailwind.config.js`, `postcss.config.js`, `tsconfig.json` |
| 2 | **Design System** | • Create `src/styles/globals.css` with Tailwind imports and custom CSS variables for the color palette (Gold #D4A574, Rose #C9935E, Dark #6B4423/#8B6F47, Light #F5F1E8/#FBF8F3, Text #3D2817, White #FFFFFF)  
• Define typography classes for Playfair Display, Cormorant, Poppins/Lato/Inter  
• Configure dark‑mode (`media`/`class` strategy) |
| 3 | **UI Components** | • Implement reusable `Button`, `Card`, `Input`, `Modal`, `Accordion`, `Carousel` (Swiper) in `src/components/ui/` using Tailwind and shadcn/ui patterns, with gold/rose‑gold hover animations |
| 4 | **Layout** | • `Header` (logo, menu, hotline, responsive hamburger)  
• `Footer` (company info, links, social icons, newsletter)  
• `MainLayout` (sticky header, global SEO `<Head>` wrapper) |
| 5 | **Home Page (`/`)** | • Hero section (full‑width background, tagline, CTA) with smooth scroll animation  
• Trust stats (icons + fade‑in)  
• Services showcase grid (3‑col desktop, 1‑col mobile)  
• Promotion banner  
• Booking CTA (quick form)  
• Testimonials carousel  
• Process timeline visualization  
• FAQ accordion  
• Newsletter signup  
• SEO meta tags (title/description/OG) |
| 6 | **Services Page (`/services`)** | • Filter buttons (All, Lông mày, Môi, Mí, Tái tạo)  
• Grid/List toggle  
• Service cards with image, name, short description, price range, “Chi tiết” link  
• Pagination if needed |
| 7 | **Service Detail (`/services/[id]`)** | • Large image + gallery  
• Pricing table (standard / VIP)  
• Duration, process, recovery time  
• Service‑specific FAQ  
• Customer reviews  
• Sticky “Đặt Lịch” button  
• Related services suggestions |
| 8 | **Authentication (JWT + PostgreSQL)** | • Mock auth API endpoints `/api/auth/login`, `/api/auth/register`, `/api/auth/me` (replace later with real backend)  
• Redux slice `authSlice` to store JWT & user profile  
• Protected‑route HOC (`withAuth`)  
• Pages: Login, Register, Forgot Password, Reset Password – using React‑Hook‑Form + Zod, validation, “Remember me”, password‑strength indicator |
| 9 | **Booking Flow (`/booking`)** | • Multi‑step wizard (service → date & time → customer info → review & mock payment → confirmation) with progress bar  
• UI components: Service dropdown, date picker, time slots, form inputs, discount‑code field, placeholder Stripe UI (`TODO: Integrate Stripe`)  
• Store progress in Redux `bookingSlice` and persist in `localStorage` |
|10| **Dark‑Mode Toggle** | • Add toggle button in header  
• Store preference in `localStorage`  
• Apply Tailwind `dark:` variants throughout the design system |
|11| **SEO & Performance** | • `<Head>` component per page (dynamic title, description, OG tags)  
• JSON‑LD for Organization, Service, Review  
• `next-sitemap` + `robots.txt` generation  
• Image optimisation (WebP, lazy‑load)  
• Lighthouse audit script in CI |
|12| **Testing** | • Unit tests (Jest + React‑Testing‑Library) for core components  
• End‑to‑end tests (Cypress) covering login → booking → confirmation  
• CI pipeline: lint → test → build → Vercel preview |
|13| **Deployment (Vercel)** | • Add `vercel.json` with rewrites for any API routes (if needed)  
• Set environment variables (`NEXT_PUBLIC_API_URL`)  
• GitHub Actions workflow to deploy on `main` push |

### Phase 2 – Important Enhancements

| # | Area | Tasks |
|---|------|-------|
|14| **Profile Page (`/profile`)** | Tabs: Personal info, Booking history, Membership, Vouchers, Settings (password, notifications, account deletion). |
|15| **Membership Page (`/membership`)** | Tier comparison table, CTA buttons, current‑member status UI, renewal flow. |
|16| **Admin Dashboard (`/admin`)** | KPI cards, charts (revenue, bookings, satisfaction), management screens for services, bookings, customers, promotions, reports. |
|17| **Email & Notification Service** | Stubbed Nodemailer/SendGrid backend, front‑end toast notifications (React Hot Toast). |
|18| **Advanced SEO** | Structured data for each service, schema.org `FAQPage`, `ItemList`. |
|19| **Accessibility** | ARIA attributes, focus traps for modals, keyboard navigation, colour‑contrast checks. |

### Phase 3 – Nice‑to‑Have Extras

| # | Area | Tasks |
|---|------|-------|
|20| **Reviews & Ratings System** | User‑generated review component, star rating, moderation workflow. |
|21| **SMS Notifications** | Integration with Twilio (or local provider). |
|22| **Full Stripe Payment Integration** | Real checkout flow, webhook handling. |
|23| **Analytics Dashboard** | Google Analytics / custom event tracking, admin view of metrics. |
|24| **Advanced Reporting** | Export PDFs, CSVs, date filters. |
|25| **Progressive Web App (PWA)** | Offline support, add‑to‑home‑screen manifest. |

---

**Next Steps**
- Commit this `README.md` to the repository.
- Create a `task.md` artifact to track individual tickets if desired.
- Begin with **Phase 1 – Project Bootstrap** and iterate through the checklist.

---

*This checklist is intended to guide development from a minimal viable product to a fully featured, SEO‑optimized, premium e‑commerce site.*

## Development Notes

### Next.js Link Syntax

Do not use the old Next.js Link syntax:
```jsx
<Link href="/">
  <a>...</a>
</Link>
```

Instead, use the new syntax:
```jsx
<Link
  href="/"
  className="..."
>
  // Nội dung
</Link>
```
