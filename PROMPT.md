# LINCY EYEBROWS BEAUTY - COMPLETE PROJECT PROMPT

## 🎯 PROJECT OVERVIEW

Bạn đang xây dựng một website thương mại điện tử sang trọng cho thương hiệu **Lincy Eyebrows Beauty** - một spa chuyên về dịch vụ phun xăm thẩm mỹ (microblading, permanent makeup) tại Hà Nội.

### Brand Information
- **Tên**: Lincy Eyebrows Beauty (Phun Xăm Thẩm Mỹ)
- **Địa chỉ**: Số 22, Ngõ 91 Phố Nguyễn Phúc Lai, Ô Chợ Dừa, Hà Nội
- **Hotline**: 0389383122
- **Services**: Phun lông mày, phun môi, phun mí, tái tạo

### Brand Identity
**Phong cách**: Sang trọng, tinh tế, quý phái
**Màu sắc chính**:
- Gold/Rose Gold: #D4A574, #C9935E
- Nâu đất: #6B4423, #8B6F47
- Nền kem: #F5F1E8, #FBF8F3
- Trắng: #FFFFFF
- Chữ tối: #3D2817

**Typography**:
- Heading: Serif sang (Playfair Display, Cormorant)
- Body: Sans-serif nhẹ (Poppins, Lato, Inter)

---

## 📋 YÊCẦU CHỨC NĂNG

### 1. TRANG CHỦ (Homepage) ⭐ PRIORITY HIGHEST
Thiết kế CỰC SANG, tối ưu SEO, dùng phối màu đã cho:

**Sections (từ trên xuống dưới)**:
1. **Header/Navigation**
   - Logo Lincy
   - Menu: Trang chủ, Dịch vụ, Hội viên, Đăng nhập/Đăng ký
   - Hotline: 0389383122 (nổi bật)
   - Responsive hamburger menu cho mobile

2. **Hero Section (MUST BE STUNNING!)**
   - Full-width background image (spa, beauty, luxurious)
   - Main tagline: "Phun Xăm Thẩm Mỹ Cao Cấp - Làm Đẹp Bền Vĩnh Viễn"
   - Sub-tagline: "Chuyên gia phun xăm quốc tế, kỹ thuật Nano Advanced"
   - CTA Button: "Đặt Lịch Ngay" (gold/rose gold, hover animation)
   - Smooth scroll animation on load

3. **Trust Section**
   - Icons + Stats: "5000+ Khách hàng hài lòng", "10+ Năm kinh nghiệm", "100% An toàn"
   - Fade-in on scroll animation

4. **Services Showcase (6 main services)**
   - Grid layout (3 columns on desktop, 1 on mobile)
   - Service cards với:
     - Icon/Image
     - Service name
     - Short description
     - Price range (theo bảng giá)
     - "Chi tiết" link

   **Services**:
   - Phun Lông Mày Nano Hairstroke (2.5M - 3.5M)
   - Phun Lông Mày Mix Brows (2.7M - 3.7M)
   - Phun Mí Mờ (800K - không có đẹp toàn diện)
   - Phun Mí Eyeliner (1.2M - không)
   - Phun Môi Nano Lips (2.4M - 3.4M)
   - Tái Tạo (700K - 1.5M)

5. **Promotion Banner**
   - Eye-catching banner với current promotions
   - "Giảm 5% cho khách hàng bề giới thiệu"
   - "Giảm thêm 10% khi đăng ký combo 2 dịch vụ"
   - "Áp dụng công dơn uư dãi tối đa 30%"

6. **Booking CTA Section (CRITICAL)**
   - Heading: "Đặt Lịch Sử Dụng Dịch Vụ"
   - Sub-heading: "Đặt lịch 24/7, xác nhận ngay tức thì"
   - Show upcoming promotions/packages
   - Quick booking form:
     - Select Service dropdown
     - Date picker (từ ngày mai)
     - Time picker
     - Name input
     - Phone input
     - "Đặt Lịch" button (prominent)
   - Show discount options below

7. **Customer Testimonials Section**
   - 3-4 testimonials carousel
   - Star rating (5⭐)
   - Customer name, avatar, service used
   - Swiper/carousel animation

8. **Process Timeline Section**
   - Từ tài liệu:
     - Ngày 1-2: Mồi phun
     - Ngày 3-4: Mồi bong
     - Ngày 10-30: Hoàn tất
   - Timeline visualization với icons
   - Eyebrow recovery visual process

9. **FAQ Section**
   - Accordion component
   - Common questions:
     - Phun xăm có đau không?
     - Kết quả bền bao lâu?
     - Có phù hợp với tất cả loại da không?
     - Giá bao nhiêu?
     - Có bảo hành không?

10. **Newsletter Signup**
    - Email input + Subscribe button
    - "Nhận tin khuyến mãi hàng tuần"

11. **Footer**
    - Company info, address, phone, email
    - Links: Services, Membership, Privacy, Terms
    - Social media icons
    - Contact form link

---

### 2. TRANG DỊCH VỤ (Services Page)
Path: `/services`

**Features**:
- Danh sách tất cả dịch vụ (organized by category)
- Filter buttons: "Tất cả", "Lông mày", "Môi", "Mí", "Tái tạo"
- Service cards grid
- View toggle: Grid/List view
- Each card shows: Image, name, description, price range, "Chi tiết" button
- Pagination nếu có nhiều services

**Service Detail Page** (`/services/:id`):
- Large service image + gallery
- Service name, description
- Pricing table:
  - Standard price
  - VIP price
- Duration: X phút
- Process description: Chi tiết quy trình
- Recovery time: Thời gian phục hồi
- Before/After gallery (large images)
- FAQ for this service
- Customer reviews section
- "Đặt Lịch" button (sticky trên desktop)
- Related services suggestion

---

### 3. TRANG ĐẶTLỊCH (Booking Page) ⭐ CRITICAL
Path: `/booking`

**Multi-step form** (với progress bar):

**Step 1: Chọn Dịch Vụ**
- Service selection
- Show price, duration
- Next button

**Step 2: Chọn Ngày & Giờ**
- Calendar component (shows only available dates)
- Time slot selector (generate from 9:00 - 18:00)
- Show available slots cho selected service
- Disabled past dates
- Next button

**Step 3: Thông Tin Khách Hàng**
- Họ tên (required)
- Số điện thoại (required, validate)
- Email (required, validate)
- Ghi chú thêm (optional)
- Tình trạng da (optional)
- Agree to terms checkbox
- Next button

**Step 4: Xem Lại & Thanh Toán**
- Review all details
- Show pricing breakdown:
  - Service price
  - Discount (if promotion code applied)
  - Total amount
- Apply promotion code input:
  - Input promo code
  - Validate with backend
  - Show discount amount
  - Update total price
- Payment options (if applicable):
  - Banking
  - Cash on arrival
  - Credit card (via Stripe)
- Confirm & Pay button

**Step 5: Xác Nhận**
- Success message
- Booking reference number
- Print button
- Email confirmation will be sent
- Link to "Booking History"
- "Back to Home" button

**Booking History** (`/booking/history`):
- List all user bookings
- Show: Date, Service, Time, Status, Actions
- Status colors: Pending (yellow), Confirmed (blue), Completed (green), Cancelled (red)
- Actions: View details, Cancel, Reschedule

---

### 4. ĐĂNG NHẬP / ĐĂNG KÝ (Authentication)

**Login Page** (`/auth/login`):
- Email/Phone input + Password input
- "Remember me" checkbox
- "Forgot password?" link
- "New user? Register here" link
- Login button
- Redirect to previous page or home after success

**Register Page** (`/auth/register`):
- Full name input
- Email input (validate format)
- Phone input (validate format)
- Password input (show strength indicator)
- Confirm password input
- Terms & conditions checkbox (required)
- Register button
- "Already have account? Login here" link
- Success: Verify email message
- Auto-redirect to login after 3 seconds

**Forgot Password** (`/auth/forgot-password`):
- Email input
- Send reset link button
- Show: "Kiểm tra email của bạn để đặt lại mật khẩu"

**Reset Password** (`/auth/reset-password?token=xxx`):
- New password input (with strength indicator)
- Confirm password input
- Submit button
- Success message: redirect to login

---

### 5. TRANG HỘI VIÊN (Membership Page)
Path: `/membership`

**Content**:
- Membership benefits explanation
- 3 tiers comparison table:
  - Silver: 5% discount
  - Gold: 10% discount + priority booking
  - Platinum: 15% discount + priority + free monthly service

- Feature comparison: Discount %, Priority booking, Free services, Bonus points
- CTA: "Đăng ký hội viên" button for each tier
- Current member status (if logged in):
  - Current tier, expiry date
  - Renewal button
  - View benefits

---

### 6. TRANG HỒSƠ CÁ NHÂN (Profile Page)
Path: `/profile` (protected)

**Tabs**:
1. **Thông tin cá nhân**
   - Edit form: Name, Email, Phone, Avatar
   - Save changes button

2. **Lịch sử đặt lịch**
   - All user bookings
   - Can cancel from here
   - Can reschedule

3. **Hội viên**
   - Current membership info
   - Renewal date
   - Benefits details
   - Upgrade button

4. **Vouchers/Promotions**
   - Available promo codes
   - Valid until dates
   - Copy code button

5. **Cài đặt**
   - Password change form
   - Email notifications toggle
   - SMS notifications toggle
   - Delete account option

---

### 7. ADMIN DASHBOARD (Optional but important)
Path: `/admin` (protected, admin only)

**Main Dashboard**:
- KPI cards: Total bookings (this month), Revenue, New customers, Pending bookings
- Charts: Revenue trend, Booking by service, Customer satisfaction

**Sections**:
- **Services Management**: Add/Edit/Delete services
- **Bookings Management**: View all, Filter, Assign staff, Mark completed
- **Customer Management**: List, search, view history
- **Promotions**: Create/Edit/Delete promo codes
- **Reports**: Monthly/Quarterly reports, export to PDF

---

## 🎨 DESIGN REQUIREMENTS

### Color Palette (MUST USE)
```
Primary Gold: #D4A574
Rose Gold: #C9935E
Dark Brown: #6B4423, #8B6F47
Background Light: #F5F1E8, #FBF8F3
Text Dark: #3D2817
White: #FFFFFF
```

### Typography
- **Headings**: Playfair Display, Cormorant (serif)
- **Body**: Poppins, Lato, Inter (sans-serif)
- **Font sizes**: h1 (56px), h2 (44px), h3 (32px), body (16px)

### Design Principles
- Minimalist luxury aesthetic
- Generous whitespace
- High-quality images (professional photography)
- Smooth animations & transitions (Framer Motion)
- Dark/Light mode support (OPTIONAL)
- Consistent spacing (8px grid system)

### Components Style
- Buttons: Rounded corners (8-12px), gold/rose gold bg, smooth hover
- Cards: Subtle shadows, rounded corners, white/cream bg
- Forms: Clean inputs, clear labels, validation messages
- Modals: Centered, overlay with blur, smooth fade-in
- Navigation: Sticky header, clear active state

---

## 🛠️ TECHNICAL STACK (EXACT)

### Frontend
- **Framework**: React 18+ hoặc Next.js 14+ (TypeScript)
- **Styling**: Tailwind CSS v3+ + custom CSS variables
- **State**: Redux Toolkit hoặc Zustand
- **Forms**: React Hook Form + Zod
- **Routing**: React Router v6 (React) hoặc Next.js routing
- **HTTP**: Axios
- **UI Components**: shadcn/ui, Headless UI, Radix UI
- **Animation**: Framer Motion, AOS (Animate on Scroll)
- **Icons**: Heroicons, React Icons
- **Date**: day.js hoặc date-fns
- **Notifications**: React Hot Toast hoặc Sonner

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.x (TypeScript)
- **Database**: MongoDB + Mongoose ODM
- **Auth**: JWT (access + refresh tokens)
- **Validation**: Joi hoặc express-validator
- **Hashing**: bcryptjs
- **Email**: Nodemailer hoặc SendGrid
- **File Storage**: Cloudinary hoặc AWS S3
- **Logging**: morgan, winston
- **Testing**: Jest + Supertest

### DevOps & Deployment
- **Hosting**: Vercel (Frontend) + Railway/Heroku (Backend)
- **Database**: MongoDB Atlas
- **Version Control**: GitHub
- **CI/CD**: GitHub Actions (optional)
- **CDN**: Cloudflare
- **Monitoring**: Sentry (error tracking)

---

## 📊 SEO REQUIREMENTS (IMPORTANT!)

### On-Page SEO
- Semantic HTML structure (h1, h2, h3, article, section)
- Meta tags: title (50-60 chars), description (150-160 chars)
- Open Graph tags (og:title, og:description, og:image)
- Structured Data (JSON-LD):
  - Organization schema
  - LocalBusiness schema
  - Service schema
  - Review/Rating schema

### Technical SEO
- Mobile responsive (tested on devices)
- Fast loading (Lighthouse score 90+):
  - FCP < 1.5s
  - LCP < 2.5s
  - CLS < 0.1
- Sitemap generation
- robots.txt
- URL structure (clean, descriptive)
- Internal linking strategy
- Image optimization (lazy loading, WebP)

### Keywords Focus
- Primary: "phun xăm thẩm mỹ Hà Nội", "phun lông mày", "phun môi", "phun mí"
- Secondary: "microblading", "permanent makeup", "spa thẩm mỹ"
- Long-tail: "dịch vụ phun xăm an toàn", "phun xăm chuyên gia"

---

## 📱 RESPONSIVE DESIGN

**Breakpoints**:
- Mobile: 320px - 639px
- Tablet: 640px - 1023px
- Desktop: 1024px+

**Mobile-First Approach**:
- 44x44px minimum touch targets
- Readable font (≥16px on inputs)
- Full-width on small screens
- Hamburger menu for navigation
- Stack all content vertically

---

## 🔐 SECURITY & PERFORMANCE

### Security
- HTTPS/SSL required
- JWT token with expiry
- Refresh token mechanism
- Password hashing (bcrypt)
- CORS configuration
- Rate limiting on API
- Input validation & sanitization
- Helmet.js for security headers

### Performance
- Code splitting (route-based)
- Image optimization
- Lazy loading
- Caching (HTTP headers)
- Minification & compression
- CDN for static assets
- Database indexing

---

## ✅ ACCEPTANCE CRITERIA

### Before Going Live
- [ ] All pages render correctly on mobile/tablet/desktop
- [ ] All forms validate input properly
- [ ] Authentication works (register, login, forgot password)
- [ ] Booking flow completes successfully end-to-end
- [ ] API endpoints all working (test with Postman)
- [ ] Database properly connected, data persists
- [ ] Images load correctly, optimized
- [ ] No console errors/warnings
- [ ] Lighthouse score 90+
- [ ] SEO meta tags populated
- [ ] Email notifications sending
- [ ] Promo codes apply discount correctly
- [ ] Responsive on all devices
- [ ] Navigation works smoothly
- [ ] No broken links
- [ ] Admin dashboard functional
- [ ] All typos/Vietnamese text correct

---

## 🚀 DEVELOPMENT WORKFLOW

1. **Setup Phase**:
   - Initialize git repo
   - Setup frontend (React/Next.js)
   - Setup backend (Express.js)
   - Connect MongoDB Atlas

2. **Frontend Development**:
   - Create folder structure
   - Design system setup (colors, typography, components)
   - Build reusable components
   - Create pages/routes
   - Setup state management
   - Implement forms with validation
   - Add animations

3. **Backend Development**:
   - Setup Express app
   - Create models/schemas
   - Implement auth middleware
   - Create API routes & controllers
   - Add validation
   - Setup email service
   - Create seed data

4. **Integration**:
   - Connect frontend to backend APIs
   - Test all flows end-to-end
   - Fix bugs & edge cases

5. **Testing**:
   - Manual testing all features
   - Test on multiple devices
   - Test on different browsers
   - Performance testing

6. **Deployment**:
   - Environment setup
   - Build optimization
   - Deploy to Vercel & Railway
   - DNS configuration
   - SSL certificate

7. **Post-Launch**:
   - Monitor errors (Sentry)
   - Monitor performance
   - User feedback collection
   - Bug fixes & improvements

---

## 📋 FILE CHECKLIST

**Frontend Key Files**:
- pages/index.tsx (Homepage)
- pages/services/index.tsx, [id].tsx
- pages/booking/index.tsx, history.tsx, confirmation.tsx
- pages/auth/login.tsx, register.tsx, forgot-password.tsx
- pages/profile/index.tsx
- pages/membership/index.tsx
- components/Home/* (hero, services, testimonials, etc)
- components/Booking/* (form, calendar, etc)
- hooks/useAuth.ts, useBooking.ts
- store/authSlice.ts, bookingSlice.ts, servicesSlice.ts
- api/services.ts, bookings.ts, auth.ts
- styles/globals.css, tailwind.css

**Backend Key Files**:
- routes/auth.routes.ts
- routes/services.routes.ts
- routes/bookings.routes.ts
- controllers/authController.ts, bookingController.ts
- models/User.ts, Service.ts, Booking.ts
- services/authService.ts, bookingService.ts, emailService.ts
- middleware/authMiddleware.ts, validation.ts

---

## 💡 TIPS FOR SUCCESS

1. **Start with Homepage**: Get design & styling perfect first
2. **Build Components Reusably**: Every button, card, form should be reusable
3. **API First**: Design API endpoints before building frontend
4. **Test Early**: Test API responses in Postman before frontend integration
5. **Mobile First**: Code mobile layout first, then scale up
6. **Use TypeScript**: Catch errors before runtime
7. **Document Code**: Comment complex logic
8. **Commit Often**: Small, meaningful commits
9. **Don't Skip SEO**: Add meta tags from the start
10. **Get Feedback**: Show progress to stakeholders regularly

---

## 📞 SUPPORT RESOURCES

- Frontend Framework Docs: https://react.dev/, https://nextjs.org/
- Tailwind CSS: https://tailwindcss.com/docs
- Express.js: https://expressjs.com/
- MongoDB: https://docs.mongodb.com/
- React Hook Form: https://react-hook-form.com/
- Framer Motion: https://www.framer.com/motion/

---

## 🎯 PRIORITY BREAKDOWN

**PHASE 1 (Critical)**:
1. Homepage ⭐⭐⭐
2. Services Page ⭐⭐⭐
3. Booking Flow ⭐⭐⭐
4. Authentication ⭐⭐⭐
5. Backend API ⭐⭐⭐

**PHASE 2 (Important)**:
6. Profile Page
7. Membership Page
8. Admin Dashboard
9. Promotions System
10. Email Notifications

**PHASE 3 (Nice-to-have)**:
11. Reviews System
12. SMS Notifications
13. Payment Integration
14. Analytics Dashboard
15. Advanced Reporting

---

**LƯU Ý QUAN TRỌNG**:
- Mục tiêu: Website CHUẨN MỰC QUỐC TẾ, sang trọng, tối ưu SEO
- Áp dụng CHÍNH XÁC các màu sắc, fonts đã cấp
- Responsive HOÀN HẢO trên tất cả thiết bị
- Code sạch, có comment, dễ bảo trì
- Test kỹ trước khi deployment

**TIMELINE**: 6-8 tuần cho MVP, 10-12 tuần cho full features

---

## 👤 PERSONA NGƯỜI DÙNG

- **Chính**: Phụ nữ 18-45 tuổi, ở Hà Nội
- **Nhu cầu**: Làm đẹp, tìm dịch vụ phun xăm uy tín, an toàn
- **Tech-savvy**: Sử dụng điện thoại nhiều, biết online booking
- **Cần**: Thông tin chi tiết, giá rõ, reviews, hình ảnh trước/sau

---

**Chúc bạn xây dựng thành công website Lincy Eyebrows Beauty! 🌟**

# Prompt for Document Creation

## Chương 1: Kiến thức cơ sở
- **Giới thiệu về bài toán tối ưu hóa tuyến đường giao hàng**: Trình bày bài toán, mục tiêu và các ứng dụng thực tiễn.
- **Các thuật toán liên quan**: Giải thích thuật toán A* (A-star) và các khái niệm liên quan như đồ thị, node, edge.
- **Công cụ và thư viện sử dụng**:
  - Osmium-tool: Cắt và lọc dữ liệu bản đồ.
  - OSMnx: Tải và xử lý dữ liệu bản đồ dưới dạng đồ thị.
  - Flask: Xây dựng ứng dụng web hiển thị bản đồ và tìm đường.

## Chương 2: Xây dựng mô hình/ Xây dựng hệ thống
- **Xử lý dữ liệu bản đồ**:
  - Cắt vùng bản đồ mục tiêu bằng Osmium-tool.
  - Lọc dữ liệu đường bộ và chuyển đổi định dạng sang XML.
- **Xây dựng hệ thống**:
  - **Mô hình hóa dữ liệu**:
    - `MapNode`: Đại diện cho các điểm trên bản đồ.
    - `MapEdge`: Đại diện cho các đoạn đường nối giữa các điểm.
  - **Thuật toán tìm đường**:
    - Sử dụng `RouteFinder` để tìm đường ngắn nhất giữa hai điểm.
  - **Ứng dụng web**:
    - Flask được sử dụng để hiển thị bản đồ và giao diện người dùng.
    - Các API như `/map-data` cung cấp dữ liệu bản đồ cho giao diện.

## Chương 3: Thực nghiệm
- **Dữ liệu**:
  - Sử dụng bản đồ khu vực Hà Nội (file `hanoi_12_districts_roads.osm`).
  - Dữ liệu fallback: `small_map.osm`.
- **Tiêu chí đánh giá**:
  - Số lượng node và edge được xử lý.
  - Thời gian xử lý và tìm đường.
- **Kết quả**:
  - Triển khai ứng dụng web trên local.
  - Hiển thị bản đồ và tìm đường thành công.
