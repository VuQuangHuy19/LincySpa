# Lincy Eyebrows Beauty - Backend Documentation

## 📋 Tổng Quan

Backend của Lincy Eyebrows Beauty được xây dựng với **Node.js + Express.js** (hoặc có thể dùng Django/Python), kết nối với **MongoDB/PostgreSQL**, cung cấp RESTful API cho tất cả các chức năng của ứng dụng.

---

## 🛠️ Tech Stack

### Core
- **Runtime**: Node.js 18+ LTS
- **Framework**: Express.js 4.x
- **Language**: JavaScript/TypeScript
- **Package Manager**: npm hoặc yarn

### Database & ORM
- **Database**: MongoDB + Mongoose ODM (hoặc PostgreSQL + Sequelize/TypeORM)
- **Caching**: Redis (optional, for sessions & caching)

### Authentication & Security
- **JWT**: jsonwebtoken (access & refresh tokens)
- **Password Hashing**: bcryptjs
- **CORS**: cors middleware
- **Rate Limiting**: express-rate-limit
- **Input Validation**: joi / express-validator
- **Helmet**: For HTTP security headers

### File Storage & Email
- **File Upload**: multer
- **Cloud Storage**: AWS S3 / Cloudinary / Firebase Storage
- **Email Service**: Nodemailer / SendGrid / Mailgun
- **Environment Variables**: dotenv

### Additional Libraries
- **Logging**: morgan, winston
- **API Documentation**: Swagger/OpenAPI
- **Testing**: Jest, Supertest
- **Code Quality**: ESLint, Prettier
- **Task Scheduling**: node-cron (for background jobs)
- **Payment**: Stripe SDK (if payment processing needed)

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.ts          # Database connection
│   │   ├── env.ts              # Environment variables
│   │   ├── cloudinary.ts        # Cloud storage config
│   │   └── email.ts             # Email service config
│   │
│   ├── middleware/
│   │   ├── authMiddleware.ts    # JWT verification
│   │   ├── errorHandler.ts      # Global error handling
│   │   ├── validation.ts        # Input validation
│   │   ├── rateLimiter.ts       # Rate limiting
│   │   └── logger.ts            # Request logging
│   │
│   ├── routes/
│   │   ├── auth.routes.ts       # /api/auth
│   │   ├── services.routes.ts   # /api/services
│   │   ├── bookings.routes.ts   # /api/bookings
│   │   ├── users.routes.ts      # /api/users
│   │   ├── memberships.routes.ts # /api/memberships
│   │   ├── promotions.routes.ts # /api/promotions
│   │   └── admin.routes.ts      # /api/admin
│   │
│   ├── controllers/
│   │   ├── authController.ts    # Auth logic
│   │   ├── serviceController.ts # Service CRUD
│   │   ├── bookingController.ts # Booking logic
│   │   ├── userController.ts    # User profile
│   │   ├── membershipController.ts
│   │   ├── promotionController.ts
│   │   └── adminController.ts   # Admin operations
│   │
│   ├── models/
│   │   ├── User.ts              # User schema
│   │   ├── Service.ts           # Service schema
│   │   ├── Booking.ts           # Booking schema
│   │   ├── Membership.ts        # Membership schema
│   │   ├── Promotion.ts         # Promotion/Coupon schema
│   │   ├── Review.ts            # Review schema
│   │   └── Admin.ts             # Admin schema
│   │
│   ├── services/
│   │   ├── authService.ts       # Auth business logic
│   │   ├── bookingService.ts    # Booking logic
│   │   ├── emailService.ts      # Email sending
│   │   ├── smsService.ts        # SMS notification (optional)
│   │   └── paymentService.ts    # Payment processing (optional)
│   │
│   ├── utils/
│   │   ├── validators.ts        # Validation rules
│   │   ├── formatters.ts        # Data formatting
│   │   ├── constants.ts         # App constants
│   │   ├── helpers.ts           # Helper functions
│   │   ├── dateUtils.ts         # Date/time utilities
│   │   └── errorHandler.ts      # Custom error classes
│   │
│   ├── types/
│   │   ├── express.d.ts         # Express type extensions
│   │   ├── auth.ts              # Auth types
│   │   ├── api.ts               # API response types
│   │   └── index.ts             # Centralized exports
│   │
│   ├── migrations/
│   │   └── [version]_initial_schema.ts
│   │
│   ├── seeds/
│   │   └── seedDatabase.ts      # Initial data population
│   │
│   └── server.ts                # Express app setup
│
├── tests/
│   ├── unit/
│   │   ├── authController.test.ts
│   │   ├── bookingService.test.ts
│   │   └── validators.test.ts
│   ├── integration/
│   │   ├── auth.integration.test.ts
│   │   └── booking.integration.test.ts
│   └── e2e/
│       └── booking-flow.e2e.test.ts
│
├── .env.example
├── .env.local
├── .eslintrc.json
├── .prettierrc.json
├── tsconfig.json
├── jest.config.js
├── docker-compose.yml (optional)
└── package.json
```

---

## 📊 Database Schema

### Collections/Tables

#### 1. **Users**
```typescript
interface User {
  _id: ObjectId;
  firstName: string;
  lastName: string;
  email: string (unique);
  phone: string (unique);
  password: string (hashed);
  avatar?: string;
  
  // Profile
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other';
  address?: string;
  city?: string;
  
  // Membership
  membershipId?: ObjectId;
  membershipStatus: 'none' | 'active' | 'expired';
  membershipJoinDate?: Date;
  
  // Account
  role: 'user' | 'admin' | 'staff';
  isVerified: boolean;
  verificationToken?: string;
  resetTokenExpiry?: Date;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  lastLogin?: Date;
  isActive: boolean;
}
```

#### 2. **Services**
```typescript
interface Service {
  _id: ObjectId;
  name: string;
  slug: string;
  category: 'eyebrows' | 'lips' | 'eyeliner' | 'enhancement';
  description: string;
  detailedDescription: string;
  
  // Pricing
  basePrice: number;
  discountedPrice?: number;
  vipPrice?: number;
  
  // Details
  duration: number; // in minutes
  processDescription: string;
  recoveryTime: string;
  
  // Media
  mainImage: string;
  gallery: string[];
  beforeAfterImages?: { before: string; after: string }[];
  
  // SEO
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  
  // Metadata
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}
```

#### 3. **Bookings**
```typescript
interface Booking {
  _id: ObjectId;
  bookingNumber: string; // Unique reference
  userId: ObjectId;
  serviceId: ObjectId;
  
  // Appointment Details
  appointmentDate: Date;
  appointmentTime: string;
  duration: number;
  
  // Cost
  basePrice: number;
  discountApplied?: number;
  promotionCode?: string;
  totalPrice: number;
  
  // Status
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  
  // Customer Notes
  notes?: string;
  skinCondition?: string;
  
  // Staff Assignment
  assignedStaff?: ObjectId;
  
  // Cancellation
  cancellationReason?: string;
  cancelledAt?: Date;
  cancelledBy?: 'user' | 'staff';
  
  // Timeline
  createdAt: Date;
  updatedAt: Date;
  reminderSent: boolean;
  reminderSentAt?: Date;
}
```

#### 4. **Memberships**
```typescript
interface Membership {
  _id: ObjectId;
  userId: ObjectId;
  tier: 'silver' | 'gold' | 'platinum';
  
  // Benefits
  discountPercentage: number;
  monthlyQuota?: number;
  priorityBooking: boolean;
  freeServices?: string[];
  bonusPoints: number;
  
  // Timeline
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  autoRenew: boolean;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
}
```

#### 5. **Promotions**
```typescript
interface Promotion {
  _id: ObjectId;
  code: string;
  title: string;
  description: string;
  
  // Discount
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  maxDiscountAmount?: number;
  
  // Validity
  startDate: Date;
  endDate: Date;
  usageLimit?: number;
  usedCount: number;
  perUserLimit?: number;
  
  // Conditions
  minOrderValue?: number;
  applicableServices: ObjectId[];
  applicableMemberships?: string[];
  
  // Status
  isActive: boolean;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
}
```

#### 6. **Reviews**
```typescript
interface Review {
  _id: ObjectId;
  userId: ObjectId;
  bookingId: ObjectId;
  serviceId: ObjectId;
  
  // Rating
  rating: number; // 1-5
  title: string;
  comment: string;
  
  // Media
  images?: string[];
  
  // Moderation
  isApproved: boolean;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  helpfulCount: number;
}
```

#### 7. **Admins**
```typescript
interface Admin {
  _id: ObjectId;
  userId: ObjectId;
  role: 'superadmin' | 'manager' | 'staff';
  
  // Permissions
  permissions: string[];
  
  // Activity
  lastActivityAt?: Date;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 🔐 Authentication & Authorization

### JWT Strategy
```typescript
// Access Token (15 minutes)
{
  sub: userId,
  email: user.email,
  role: user.role,
  iat: timestamp,
  exp: timestamp + 15min
}

// Refresh Token (7 days) - stored in database
{
  sub: userId,
  type: 'refresh',
  iat: timestamp,
  exp: timestamp + 7days
}
```

### Middleware Implementation
```typescript
// middleware/authMiddleware.ts
export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      // Trigger refresh token logic
      return res.status(401).json({ message: 'Token expired' });
    }
    res.status(403).json({ message: 'Invalid token' });
  }
};

export const authorizeRole = (allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!allowedRoles.includes(req.user?.role)) {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    next();
  };
};
```

---

## 🚀 API Endpoints

### Authentication
```
POST   /api/auth/register          Register new user
POST   /api/auth/login             Login user
POST   /api/auth/logout            Logout user
POST   /api/auth/refresh-token     Refresh access token
POST   /api/auth/forgot-password   Initiate password reset
POST   /api/auth/reset-password    Complete password reset
POST   /api/auth/verify-email      Verify email address
```

### Services
```
GET    /api/services               Get all services
GET    /api/services/:id           Get service details
GET    /api/services/category/:cat Get services by category
POST   /api/services               Create service (admin)
PUT    /api/services/:id           Update service (admin)
DELETE /api/services/:id           Delete service (admin)
```

### Bookings
```
GET    /api/bookings               Get user's bookings
GET    /api/bookings/:id           Get booking details
POST   /api/bookings               Create new booking
PUT    /api/bookings/:id           Update booking
DELETE /api/bookings/:id           Cancel booking
GET    /api/bookings/availability  Check availability
POST   /api/bookings/:id/confirm   Confirm booking
GET    /api/bookings/history       Get booking history
```

### Users
```
GET    /api/users/profile          Get user profile
PUT    /api/users/profile          Update user profile
GET    /api/users/:id              Get user details (admin)
PUT    /api/users/:id              Update user (admin)
DELETE /api/users/:id              Delete user (admin)
GET    /api/users                  List users (admin)
```

### Memberships
```
GET    /api/memberships            Get membership details
POST   /api/memberships            Register for membership
PUT    /api/memberships/:id        Update membership
GET    /api/memberships/tiers      Get available tiers
```

### Promotions & Discounts
```
GET    /api/promotions             Get active promotions
POST   /api/promotions/validate    Validate promo code
GET    /api/promotions/:code       Get promotion details
```

### Admin
```
GET    /api/admin/dashboard        Dashboard data
GET    /api/admin/reports          Generate reports
GET    /api/admin/analytics        Analytics data
POST   /api/admin/services         Create service
GET    /api/admin/bookings         Manage bookings
GET    /api/admin/customers        Customer management
POST   /api/admin/promotions       Create promotion
GET    /api/admin/stats            Business statistics
```

---

## 🔄 Core Services

### Auth Service
```typescript
// services/authService.ts
class AuthService {
  async register(userData: RegisterInput): Promise<User> {
    // Validate input
    // Check if user exists
    // Hash password
    // Create user
    // Send verification email
    // Return user (without password)
  }
  
  async login(email: string, password: string): Promise<{ token: string; refreshToken: string }> {
    // Find user
    // Validate password
    // Generate tokens
    // Update lastLogin
    // Return tokens
  }
  
  async refreshAccessToken(refreshToken: string): Promise<string> {
    // Verify refresh token
    // Generate new access token
    // Return new token
  }
  
  async resetPassword(email: string, newPassword: string): Promise<void> {
    // Find user by reset token
    // Verify token expiry
    // Hash new password
    // Update password
    // Invalidate refresh tokens
  }
}
```

### Booking Service
```typescript
// services/bookingService.ts
class BookingService {
  async checkAvailability(serviceId: string, date: Date): Promise<string[]> {
    // Get service duration
    // Fetch bookings for that date
    // Calculate available time slots
    // Return available times
  }
  
  async createBooking(bookingData: BookingInput): Promise<Booking> {
    // Validate input
    // Check service exists
    // Check time slot available
    // Apply discount if promo code valid
    // Create booking
    // Send confirmation email
    // Return booking
  }
  
  async cancelBooking(bookingId: string, reason: string): Promise<void> {
    // Find booking
    // Check cancellation policy
    // Update booking status
    // Send cancellation email
    // Refund if applicable
  }
  
  async getBookingHistory(userId: string): Promise<Booking[]> {
    // Query bookings by userId
    // Populate service details
    // Sort by date desc
    // Return bookings
  }
}
```

### Email Service
```typescript
// services/emailService.ts
class EmailService {
  async sendVerificationEmail(user: User): Promise<void> {
    // Generate verification link
    // Send email with template
  }
  
  async sendBookingConfirmation(booking: Booking): Promise<void> {
    // Get booking & user details
    // Render HTML template
    // Send email
  }
  
  async sendBookingReminder(booking: Booking): Promise<void> {
    // Send reminder 24h before appointment
  }
  
  async sendPromotionalEmail(users: User[], promotion: Promotion): Promise<void> {
    // Send bulk promotional emails
  }
}
```

---

## 🗝️ Input Validation

### Joi Schemas
```typescript
// utils/validators.ts
export const registerSchema = Joi.object({
  firstName: Joi.string().required().max(50),
  lastName: Joi.string().required().max(50),
  email: Joi.string().email().required(),
  phone: Joi.string().pattern(/^[0-9]{10,}$/).required(),
  password: Joi.string()
    .min(8)
    .pattern(/[A-Z]/)
    .pattern(/[a-z]/)
    .pattern(/[0-9]/)
    .required(),
  confirmPassword: Joi.ref('password'),
  agreeToTerms: Joi.boolean().valid(true).required(),
});

export const bookingSchema = Joi.object({
  serviceId: Joi.string().required(),
  appointmentDate: Joi.date().min('now').required(),
  appointmentTime: Joi.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).required(),
  notes: Joi.string().max(500),
  promotionCode: Joi.string().max(20),
});
```

---

## 📧 Email Templates

### Booking Confirmation
```html
<h2>Xác Nhận Lịch Hẹn</h2>
<p>Chào {{ firstName }},</p>
<p>Lịch hẹn của bạn đã được xác nhận:</p>
<ul>
  <li><strong>Dịch vụ:</strong> {{ serviceName }}</li>
  <li><strong>Ngày:</strong> {{ date }}</li>
  <li><strong>Giờ:</strong> {{ time }}</li>
  <li><strong>Mã lịch:</strong> {{ bookingNumber }}</li>
</ul>
<p>Tổng tiền: {{ totalPrice }} VND</p>
<p>Quý khách vui lòng đến 15 phút trước giờ hẹn.</p>
```

### Booking Reminder
```html
<h2>Nhắc Nhở Lịch Hẹn</h2>
<p>Chào {{ firstName }},</p>
<p>Chúng tôi sắp có cuộc hẹn của bạn ngày mai:</p>
<p>{{ serviceName }} - {{ time }}</p>
<p>Địa chỉ: Số 22, Ngõ 91 Phố Nguyễn Phúc Lai, Hà Nội</p>
```

---

## 🎯 Business Logic Examples

### Calculate Price with Discount
```typescript
function calculateBookingPrice(
  basePrice: number,
  promotion?: Promotion,
  membership?: Membership
): number {
  let finalPrice = basePrice;
  
  // Apply promotion discount
  if (promotion && promotion.isActive) {
    const discount = promotion.discountType === 'percentage'
      ? (basePrice * promotion.discountValue) / 100
      : promotion.discountValue;
    finalPrice -= Math.min(discount, promotion.maxDiscountAmount || Infinity);
  }
  
  // Apply membership discount
  if (membership && membership.isActive) {
    finalPrice *= (1 - membership.discountPercentage / 100);
  }
  
  return Math.max(0, Math.round(finalPrice * 100) / 100);
}
```

### Time Slot Generation
```typescript
function generateTimeSlots(
  serviceId: string,
  date: Date,
  serviceDuration: number
): string[] {
  const workStart = 9 * 60; // 9:00
  const workEnd = 18 * 60;  // 18:00
  const slots: string[] = [];
  
  for (let time = workStart; time < workEnd; time += 30) {
    const hour = Math.floor(time / 60);
    const minute = time % 60;
    slots.push(`${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`);
  }
  
  // Filter out booked times
  // ... (fetch bookings and filter)
  
  return slots;
}
```

---

## 🧪 Testing

### Unit Test Example
```typescript
// tests/unit/bookingService.test.ts
describe('BookingService', () => {
  let bookingService: BookingService;
  
  beforeEach(() => {
    bookingService = new BookingService();
  });
  
  it('should create booking with valid data', async () => {
    const mockBookingData = { /* ... */ };
    const result = await bookingService.createBooking(mockBookingData);
    
    expect(result).toHaveProperty('_id');
    expect(result.status).toBe('pending');
  });
  
  it('should throw error if time slot not available', async () => {
    await expect(
      bookingService.createBooking(invalidData)
    ).rejects.toThrow('Time slot not available');
  });
});
```

### Integration Test Example
```typescript
// tests/integration/booking.test.ts
describe('Booking API', () => {
  it('should complete booking flow', async () => {
    // 1. Create user
    const user = await request(app).post('/api/auth/register').send(userData);
    const token = user.body.token;
    
    // 2. Get available times
    const availability = await request(app)
      .get('/api/bookings/availability')
      .query({ serviceId, date });
    
    // 3. Create booking
    const booking = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${token}`)
      .send(bookingData);
    
    expect(booking.status).toBe(201);
    expect(booking.body).toHaveProperty('bookingNumber');
  });
});
```

---

## 🚀 Deployment

### Environment Variables
```env
NODE_ENV=production
PORT=3001

# Database
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/lincy
DB_NAME=lincy_eyebrows

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_REFRESH_SECRET=your_refresh_secret
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d

# Email
EMAIL_SERVICE=gmail
EMAIL_USER=noreply@lincyeyebrows.vn
EMAIL_PASSWORD=your_app_password
EMAIL_FROM=Lincy Beauty <noreply@lincyeyebrows.vn>

# Cloud Storage
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend
FRONTEND_URL=https://lincyeyebrows.vn
CORS_ORIGIN=https://lincyeyebrows.vn

# Logging
LOG_LEVEL=info
```

### Production Checklist
- [ ] Environment variables set correctly
- [ ] Database backups enabled
- [ ] SSL certificate configured
- [ ] Rate limiting enabled
- [ ] CORS properly configured
- [ ] Error monitoring (Sentry) setup
- [ ] Analytics logging setup
- [ ] Database indexes created
- [ ] API documentation generated
- [ ] Health check endpoint working

---

## 📚 Related Documentation

- [Frontend Documentation](./FRONTEND.md)
- [Installation Guide](./INSTALLATION.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [API Documentation](./docs/API_DOCUMENTATION.md)

---

**Last Updated**: May 2024  
**Backend Version**: 1.0  
**Maintainer**: Backend Team
