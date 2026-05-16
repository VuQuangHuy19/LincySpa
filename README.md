# Lincy Eyebrows Beauty - Website Thương Hiệu

## 🌟 Tổng Quan Dự Án

**Lincy Eyebrows Beauty** là một trang web thương mại điện tử hiện đại cho thương hiệu Spa chuyên về dịch vụ phun xăm thẩm mỹ, chăm sóc mắt và lông mày. Trang web được thiết kế với phong cách sang trọng, tinh tế, quý phái kết hợp công nghệ SEO tối ưu.

### Thông Tin Liên Hệ Thương Hiệu
- **Tên thương hiệu**: Lincy Eyebrows Beauty
- **Địa chỉ**: Số 22, Ngõ 91 Phố Nguyễn Phúc Lai, Ô Chợ Dừa, Hà Nội, Việt Nam
- **Số điện thoại**: 0389383122
- **Chuyên môn**: Phun xăm thẩm mỹ, chăm sóc mắt, tái tạo lông mày

---

## 📋 Yêu Cầu Chức Năng

### 1. **Trang Chủ (Homepage)**
- Hero section banner sang trọng với hình ảnh cao cấp
- Giới thiệu thương hiệu ngắn gọn, đầy cảm xúc
- Showcase các dịch vụ chính
- Testimonial từ khách hàng
- Call-to-action "Đặt Lịch" rõ ràng

### 2. **Đặt Lịch Sử Dụng Dịch Vụ**
- Form đặt lịch đơn giản, intuitive
- Hiển thị các gói khuyến mãi hấp dẫn
- Chọn loại dịch vụ, ngày giờ
- Lưu trữ lịch sử đặt lịch cá nhân

### 3. **Hệ Thống Xác Thực**
- Đăng ký tài khoản mới
- Đăng nhập
- Quên mật khẩu / Đặt lại mật khẩu

### 4. **Trang Dịch Vụ (Services)**
- Liệt kê tất cả dịch vụ
- Phun Lông Mày (Nano Hairstroke, Mix Brows, Shading, Nano Hairstroke Nam)
- Phun Môi (Nano Lips)
- Phun Mí (Mí Mờ, Eyeliner)
- Tái Tạo (Tái Tạo Mày/Mí, Tài Tạo Môi)
- Giá chi tiết từ bảng giá
- Mô tả quy trình, thời gian phục hồi
- Hình ảnh trước/sau

### 5. **Trang Hội Viên (Membership)**
- Thông tin chương trình hội viên
- Lợi ích hội viên
- Tuyến đặc biệt cho khách hàng thân thiết
- Đăng ký hội viên

### 6. **Tối Ưu SEO**
- Meta tags hợp lý
- Structured data cho schema markup
- Sitemap và robots.txt
- Performance tối ưu (Lighthouse score 90+)
- Mobile responsive
- Fast loading time

---

## 🎨 Yêu Cầu Thiết Kế

### Bảng Màu (Palette)
Từ tài liệu brand Lincy:
- **Màu chính**: Gold/Rose Gold (#D4A574, #C9935E)
- **Màu nền**: Hạt lúa mỳ nhạt (#F5F1E8, #FBF8F3)
- **Màu nhấn**: Nâu đất (#6B4423, #8B6F47)
- **Màu chữ**: Nâu đậm (#3D2817)
- **Accent**: Trắng tinh khiết (#FFFFFF)

### Typography
- **Heading**: Serif font sang trọng (Playfair Display, Cormorant)
- **Body**: Sans-serif nhẹ nhàng (Lato, Poppins, Inter)

### Phong Cách Thiết Kế
- Minimalist sang trọng (Luxury Minimalism)
- Generous whitespace
- Ảnh chất lượng cao
- Animations tinh tế, không quá
- Dark/Light mode support

---

## 🏗️ Stack Công Nghệ

### Frontend
- **Framework**: React 18+ / Next.js 14+
- **Styling**: Tailwind CSS + SASS
- **State Management**: Redux Toolkit / Zustand
- **HTTP Client**: Axios / Fetch API
- **Form**: React Hook Form + Zod
- **Routing**: React Router v6 / Next.js Router
- **UI Components**: shadcn/ui, Headless UI
- **Animation**: Framer Motion, AOS (Animate On Scroll)
- **Icons**: Heroicons, React Icons

### Backend
- **Framework**: Node.js + Express.js / Python Django / Firebase
- **Database**: MongoDB / PostgreSQL
- **Authentication**: JWT / OAuth2
- **API**: RESTful API / GraphQL
- **Email**: Nodemailer / SendGrid
- **File Storage**: AWS S3 / Cloudinary / Firebase Storage
- **Validation**: Joi / Yup

### DevOps & Deployment
- **Version Control**: Git/GitHub
- **CI/CD**: GitHub Actions / GitLab CI
- **Hosting**: Vercel / Netlify (Frontend) + Heroku/Railway (Backend)
- **Database Hosting**: MongoDB Atlas / AWS RDS
- **CDN**: Cloudflare

---

## 📁 Cấu Trúc Thư Mục

```
lincy-eyebrows-beauty/
├── README.md
├── FRONTEND.md
├── BACKEND.md
├── INSTALLATION.md
├── DEPLOYMENT.md
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── utils/
│   │   ├── styles/
│   │   ├── assets/
│   │   └── App.tsx
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── utils/
│   │   ├── config/
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── database/
│       └── migrations/
│
└── docs/
    ├── API_DOCUMENTATION.md
    ├── DATABASE_SCHEMA.md
    └── USER_MANUAL.md
```

---

## 🚀 Tính Năng Chính

### User Features
- ✅ Xem danh sách dịch vụ chi tiết
- ✅ Đặt lịch online 24/7
- ✅ Theo dõi lịch sử đặt lịch
- ✅ Xem gói khuyến mãi
- ✅ Quản lý hồ sơ cá nhân
- ✅ Hội viên program
- ✅ Nhận thông báo về khuyến mãi

### Admin Features
- ✅ Quản lý dịch vụ
- ✅ Quản lý lịch đặt (Schedule Management)
- ✅ Quản lý khách hàng
- ✅ Báo cáo doanh thu
- ✅ Quản lý khuyến mãi
- ✅ Quản lý team / staff
- ✅ Phân tích analytics

---

## 📱 Responsive Design
- Mobile First Approach
- Hỗ trợ: Mobile, Tablet, Desktop
- Breakpoints: 320px, 640px, 768px, 1024px, 1280px+

---

## 🔒 Bảo Mật
- HTTPS/SSL bắt buộc
- JWT token với refresh token
- Password hashing (bcrypt)
- CSRF protection
- Rate limiting
- Input validation & sanitization
- CORS configuration

---

## ⚡ Performance Targets
- Lighthouse Score: 90+
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1
- Time to Interactive: < 3.5s

---

## 📊 Analytics & SEO
- Google Analytics 4 integration
- Meta Pixel (Facebook) setup
- Structured Data (JSON-LD)
- Sitemap generation
- robots.txt optimization
- Meta descriptions & Open Graph tags
- Schema markup cho:
  - Organization
  - LocalBusiness
  - Service
  - Review/Rating

---

## 👥 Team Requirements
- Frontend Developer: 1-2
- Backend Developer: 1-2
- UI/UX Designer: 1
- DevOps Engineer: 1 (optional)
- QA Tester: 1

---

## 📅 Timeline (Ước Tính)
- Phase 1 (Design & Setup): 1-2 tuần
- Phase 2 (Frontend Development): 2-3 tuần
- Phase 3 (Backend Development): 2-3 tuần
- Phase 4 (Integration & Testing): 1-2 tuần
- Phase 5 (Deployment): 3-5 ngày

**Total: 6-10 tuần**

---

## 📝 Quy Trình Phát Triển

1. **Planning & Design**: Wireframe, Mockup
2. **Frontend Development**: Component-based development
3. **Backend Development**: API design, Database schema
4. **Integration**: Frontend + Backend connection
5. **Testing**: Unit tests, Integration tests, E2E tests
6. **Deployment**: Staging → Production
7. **Monitoring**: Performance, Error tracking, User analytics

---

## 🔗 Resources & References

### Design Inspiration
- iBrow Spa (ibrowspa.com)
- Sugar & Silk Beauty
- Hazel Salon (Seattle)
- Float Luxury Spa

### Tools & Services
- Figma (Design)
- Postman (API Testing)
- GitHub (Version Control)
- Vercel (Frontend Hosting)
- Railway/Heroku (Backend Hosting)
- MongoDB Atlas (Database)

---

## 📞 Support & Maintenance

### Post-Launch Support
- Bug fixes
- Performance monitoring
- Security updates
- Feature additions based on user feedback
- Regular backups
- SEO monitoring & optimization

---

## 📄 License & Copyright

© 2024 Lincy Eyebrows Beauty. All rights reserved.

---

**Last Updated**: May 2024  
**Version**: 1.0
