# Lincy Eyebrows Beauty - Deployment Guide

## 📋 Pre-Deployment Checklist

### Code Quality
- [ ] All tests passing (npm test)
- [ ] No console errors/warnings in browser
- [ ] ESLint passed (npm run lint)
- [ ] Code formatted with Prettier
- [ ] No hardcoded credentials
- [ ] No unused imports/variables
- [ ] Comments removed (except necessary docs)

### Functionality Testing
- [ ] All pages load correctly
- [ ] Authentication works (register, login, password reset)
- [ ] Booking flow completes end-to-end
- [ ] Form validation works properly
- [ ] API calls successful
- [ ] Database operations working
- [ ] Email notifications sending
- [ ] Promo codes apply correctly
- [ ] Responsive on all screen sizes

### Performance & SEO
- [ ] Lighthouse score 90+ (all metrics)
- [ ] Google PageSpeed Insights 90+
- [ ] Meta tags populated on all pages
- [ ] Sitemap generated and valid
- [ ] robots.txt configured
- [ ] Open Graph tags present
- [ ] Images optimized
- [ ] No 404 links in sitemap

### Security Verification
- [ ] HTTPS/SSL working
- [ ] JWT tokens properly implemented
- [ ] Password hashing implemented
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Input validation on all forms
- [ ] XSS protection enabled
- [ ] CSRF tokens implemented
- [ ] Environment variables not exposed

---

## 🚀 DEPLOYMENT ENVIRONMENTS

### Development
```
Frontend: http://localhost:3000
Backend: http://localhost:3001
Database: MongoDB Local
```

### Staging
```
Frontend: https://staging.lincyeyebrows.vn
Backend: https://api-staging.lincyeyebrows.vn
Database: MongoDB Atlas (Staging cluster)
```

### Production
```
Frontend: https://lincyeyebrows.vn
Backend: https://api.lincyeyebrows.vn
Database: MongoDB Atlas (Production cluster)
```

---

## 🌐 DOMAIN & DNS SETUP

### Domain Registration
1. Register domain at registrar (Godaddy, Namecheap, etc.)
2. Domain: lincyeyebrows.vn

### DNS Configuration (Vercel + Railway)

**For Frontend (Vercel)**:
```
Add CNAME record:
Name: www
Value: cname.vercel-dns.com

Or add A records:
Name: @ (root)
Value: 76.76.19.21
       76.76.19.22
       76.76.19.23
       76.76.19.24
```

**For Backend (Railway)**:
```
Add CNAME record:
Name: api
Value: [railway-provided-domain]

Or configure at Railway dashboard directly
```

### Email Configuration (SendGrid/Mailgun)
```
MX Records for email:
mx.sendgrid.net priority 10
...
```

---

## 📦 FRONTEND DEPLOYMENT (Vercel)

### Step 1: Connect GitHub to Vercel

```bash
# 1. Push code to GitHub
git push origin main

# 2. Go to https://vercel.com
# 3. Import project from GitHub
# 4. Select repository: lincy-eyebrows-beauty
# 5. Choose root directory: ./frontend
```

### Step 2: Configure Environment Variables

In Vercel dashboard → Settings → Environment Variables:

```env
# Staging
REACT_APP_API_URL=https://api-staging.lincyeyebrows.vn
REACT_APP_ENVIRONMENT=staging

# Production
REACT_APP_API_URL=https://api.lincyeyebrows.vn
REACT_APP_ENVIRONMENT=production
REACT_APP_GOOGLE_ANALYTICS_ID=G-XXXXXXXX
REACT_APP_FACEBOOK_PIXEL_ID=XXXXXXXXX
REACT_APP_CLOUDINARY_NAME=your_cloudinary_name
```

### Step 3: Configure Build Settings

```
Build Command: npm run build
Output Directory: .next (or build for React)
Install Command: npm install
Node Version: 18.x
```

### Step 4: Deploy

```bash
# Option 1: Automatic deployment on push
# Vercel deploys automatically when you push to main

# Option 2: Manual deployment
# Click "Deploy" button in Vercel dashboard

# Check deployment logs
# Go to Deployments tab in Vercel
```

### Step 5: Configure Custom Domain

```
1. Go to Vercel Project Settings
2. Domains section
3. Add custom domain: lincyeyebrows.vn
4. Configure DNS records (as shown above)
5. Wait for DNS propagation (up to 24 hours)
```

### Monitoring

```
Vercel Dashboard:
- Analytics: Check performance metrics
- Deployments: View deployment history
- Logs: Check build logs and errors
- Real-time: Monitor page performance
```

---

## 🖥️ BACKEND DEPLOYMENT (Railway)

### Step 1: Create Railway Account

1. Go to https://railway.app
2. Sign up with GitHub
3. Create new project

### Step 2: Connect GitHub Repository

```bash
# In Railway dashboard:
1. Create New → Project
2. Select GitHub
3. Authorize Railway
4. Select repository: lincy-eyebrows-beauty
5. Choose branch: main
```

### Step 3: Configure Backend Service

```yaml
# railway.toml
[build]
builder = "nixpacks"

[deploy]
startCommand = "npm start"
restartPolicyMaxRetries = 5
restartPolicyWindowMs = 60000
```

### Step 4: Add Environment Variables

In Railway dashboard → Project → Variables:

```env
NODE_ENV=production
PORT=3001

# Database (MongoDB Atlas)
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/lincy?retryWrites=true&w=majority
DB_NAME=lincy_eyebrows_prod

# JWT
JWT_SECRET=your_super_secret_production_key_min_32_chars
JWT_REFRESH_SECRET=your_super_secret_refresh_key
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d

# Email Service
EMAIL_SERVICE=sendgrid
SENDGRID_API_KEY=SG.xxxxxxxxxxxxx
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

# Optional: SMS Service
TWILIO_ACCOUNT_SID=AC_xxxxx
TWILIO_AUTH_TOKEN=your_token
TWILIO_PHONE_NUMBER=+1xxxxxxx

# Optional: Payment
STRIPE_SECRET_KEY=sk_live_xxxxx
STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
```

### Step 5: Add MongoDB Service

**Option A: MongoDB Atlas (Recommended)**
```
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create cluster (choose Asia region)
3. Create database user
4. Get connection string
5. Add to Railway variables as MONGODB_URI
```

**Option B: Railway MongoDB Plugin**
```
1. In Railway, go to Plugins
2. Add MongoDB
3. Configure (automatically added to variables)
```

### Step 6: Deploy Backend

```bash
# Railway auto-deploys on GitHub push
# Or manually deploy:
1. In Railway dashboard
2. Go to Deployments
3. Click "Deploy" button

# Check logs
railway logs
```

### Step 7: Get Custom Domain

```
In Railway dashboard:
1. Go to Project Settings
2. Add Custom Domain
3. Domain: api.lincyeyebrows.vn
4. Configure DNS CNAME at registrar
5. Wait for SSL certificate
```

---

## 🗄️ DATABASE SETUP (MongoDB Atlas)

### Step 1: Create MongoDB Atlas Account

```
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up with Google/GitHub
3. Create organization
```

### Step 2: Create Production Cluster

```
1. Create New Cluster
2. Provider: AWS
3. Region: Asia Pacific (ap-southeast-1) - Singapore
   or (ap-northeast-1) - Tokyo
   (Close to Vietnam)
4. Cluster type: Shared (free tier)
5. Name: lincy-eyebrows-prod
```

### Step 3: Configure Security

```
Network Access:
1. IP Whitelist:
   - Add IP: 0.0.0.0/0 (allow all - or specific IPs)
   - Or add specific: Railway IP, Vercel IP

Database Users:
1. Create user: dbuser
2. Password: [strong password]
3. Permissions: Read/Write to any database
4. Save password securely
```

### Step 4: Create Database & Collections

```
Database:
1. Go to Collections
2. Create database: lincy_eyebrows_prod
3. Collections (auto-created on first insert):
   - users
   - services
   - bookings
   - memberships
   - promotions
   - reviews
   - etc.
```

### Step 5: Get Connection String

```
1. Go to Databases → Connect
2. Choose: Connect your application
3. Driver: Node.js, Version: 4.x
4. Copy connection string

Format:
mongodb+srv://dbuser:password@cluster.mongodb.net/lincy_eyebrows_prod?retryWrites=true&w=majority

Add to Railway variables as MONGODB_URI
```

### Step 6: Setup Backups

```
1. In Atlas dashboard
2. Go to Backup
3. Enable automatic backups
4. Backup frequency: Daily
5. Retention: 35 days
```

---

## 📧 EMAIL SERVICE SETUP (SendGrid)

### Step 1: Create SendGrid Account

```
1. Go to https://sendgrid.com
2. Sign up
3. Verify email
```

### Step 2: Generate API Key

```
1. Dashboard → Settings → API Keys
2. Create API Key
3. Full Access
4. Copy key and save securely
```

### Step 3: Configure Sender Email

```
1. Settings → Sender Authentication
2. Authenticate domain:
   - Domain: lincyeyebrows.vn
   - Or use SendGrid domain
3. Add DNS records (as instructed)
4. Verify
```

### Step 4: Add to Environment Variables

```
SENDGRID_API_KEY=SG.xxxxxxxxxxxxx
EMAIL_FROM=Lincy Beauty <noreply@lincyeyebrows.vn>
```

### Step 5: Test Email

```bash
# Test endpoint
curl -X POST http://localhost:3001/api/admin/send-test-email \
  -H "Content-Type: application/json" \
  -d '{"email":"your-email@example.com"}'

# Check SendGrid dashboard for delivery
```

---

## 🖼️ IMAGE STORAGE SETUP (Cloudinary)

### Step 1: Create Cloudinary Account

```
1. Go to https://cloudinary.com
2. Sign up (free tier: 25GB storage)
3. Verify email
```

### Step 2: Get API Credentials

```
1. Dashboard
2. Copy:
   - Cloud Name
   - API Key
   - API Secret
```

### Step 3: Add to Environment Variables

```
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
REACT_APP_CLOUDINARY_NAME=your_cloud_name
REACT_APP_CLOUDINARY_UPLOAD_PRESET=your_preset
```

### Step 4: Create Upload Preset

```
1. Settings → Upload
2. Add upload preset
3. Name: lincy_uploads
4. Unsigned
5. Save
```

---

## 🔍 SSL & HTTPS

### Auto SSL (Recommended)

```
Vercel:
- Automatic SSL certificate
- Renews automatically
- No action needed

Railway:
- Automatic SSL for custom domain
- Free via Let's Encrypt
- Auto-renews
```

### Manual SSL (if needed)

```
Using Cloudflare:
1. Add domain to Cloudflare
2. Update nameservers at registrar
3. Full SSL (Flexible or Full)
4. Auto-renews
```

---

## 📊 MONITORING & ANALYTICS

### Frontend Monitoring (Vercel)

```
1. Vercel Analytics:
   - Dashboard → Analytics
   - View: Core Web Vitals, Performance
   - Track: Page loads, user interactions

2. Google Analytics:
   - Add GA tracking to React
   - Monitor: Traffic, user behavior
   - Setup goals: Bookings, signups

3. Sentry (Error Tracking):
   - Sign up at https://sentry.io
   - Create project
   - Add SDK to React
   - Monitor: Errors, exceptions
```

### Backend Monitoring (Railway)

```
1. Railway Metrics:
   - CPU, Memory, Network usage
   - View in Railway dashboard

2. Logs:
   - Access via: railway logs
   - Real-time monitoring
   - Search & filter logs

3. Error Tracking:
   - Sentry integration
   - Winston logging
```

### Database Monitoring (MongoDB)

```
1. Atlas Dashboard:
   - Cluster metrics
   - Connection statistics
   - Storage usage

2. Performance Advisor:
   - Recommendations
   - Slow query analyzer
```

---

## 🔐 SECURITY IN PRODUCTION

### Enable HTTPS
- [x] All traffic redirected from HTTP to HTTPS
- [x] HSTS header enabled
- [x] Certificates auto-renewed

### API Security
```
1. CORS:
   CORS_ORIGIN=https://lincyeyebrows.vn

2. Rate Limiting:
   - Implement express-rate-limit
   - 100 requests per 15 minutes per IP
   - 10 failed login attempts per 15 mins

3. Helmet.js:
   - XSS protection
   - CSRF protection
   - Content Security Policy

4. JWT:
   - Access token: 15 minutes
   - Refresh token: 7 days
   - Rotate tokens regularly
```

### Database Security
```
1. MongoDB Atlas:
   - IP Whitelist configured
   - Strong password (20+ chars)
   - Encrypted at rest & in transit

2. Backups:
   - Automatic daily backups
   - 35-day retention
   - Test restore regularly
```

### Environment Variables
```
- Never commit .env files
- Use secrets management (Railway, Vercel)
- Rotate secrets quarterly
- Audit access logs
```

---

## 📈 PERFORMANCE OPTIMIZATION

### Frontend Performance

```javascript
// 1. Code Splitting
import { lazy, Suspense } from 'react';
const Services = lazy(() => import('./Services'));

// 2. Image Optimization
import Image from 'next/image';
<Image src="..." width={400} height={300} />

// 3. Lazy Loading
const BookingForm = lazy(() => import('./BookingForm'));

// 4. Caching
// Service Workers, HTTP caching headers
```

### Backend Performance

```javascript
// 1. Database Indexing
db.bookings.createIndex({ userId: 1, createdAt: -1 });
db.services.createIndex({ category: 1 });

// 2. Caching (Redis)
const cache = redis.createClient();
cache.get('services', ...);

// 3. Pagination
// /api/bookings?page=1&limit=20

// 4. Connection Pooling
// MongoDB connection pool size
```

### CDN Configuration

```
Cloudflare:
1. Add domain
2. Full setup
3. Configure:
   - Caching level: Cache Everything
   - Browser cache: 1 month
   - Minify: On
   - Gzip: On
```

---

## 🔄 CONTINUOUS DEPLOYMENT

### GitHub Actions (Optional)

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm test
      - run: npm run lint

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Vercel
        run: vercel deploy --prod --token ${{ secrets.VERCEL_TOKEN }}

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Railway
        run: railway deploy --no-cache
```

---

## ✅ POST-DEPLOYMENT CHECKLIST

### Verify Everything Works

```bash
# 1. Frontend
curl https://lincyeyebrows.vn
# Should return HTML

# 2. API
curl https://api.lincyeyebrows.vn/api/health
# Should return: { "status": "ok" }

# 3. Database
# Check MongoDB Atlas shows connections

# 4. SSL
curl -I https://lincyeyebrows.vn
# Should show: HTTP/2 200 and valid SSL cert
```

### Functional Testing

- [ ] Homepage loads, hero image visible
- [ ] Services page displays all services
- [ ] Booking form works end-to-end
- [ ] Authentication: register → verify → login
- [ ] Can make booking and get confirmation
- [ ] Admin dashboard accessible
- [ ] Email notifications sending
- [ ] Promo codes apply correctly
- [ ] Mobile responsive works
- [ ] No console errors

### Performance Testing

- [ ] Lighthouse score 90+ (all metrics)
- [ ] Page loads < 3 seconds
- [ ] Mobile loads < 5 seconds
- [ ] Images load quickly (lazy loading working)
- [ ] No 404 errors in Network tab

### Security Testing

- [ ] HTTPS enforced (HTTP → HTTPS redirect)
- [ ] No sensitive data in browser storage
- [ ] CORS only allows our domain
- [ ] Rate limiting working
- [ ] Invalid tokens rejected
- [ ] XSS/CSRF protection working

### Analytics Setup

- [ ] Google Analytics tracking
- [ ] Facebook Pixel firing
- [ ] Sentry collecting errors
- [ ] Server logs working

---

## 🚨 EMERGENCY PROCEDURES

### Site Down

```bash
# 1. Check status
# Vercel: https://status.vercel.com
# Railway: https://status.railway.app
# MongoDB: https://status.mongodb.com

# 2. Check logs
# Frontend: Vercel Deployments → Logs
# Backend: railway logs
# Database: MongoDB alerts

# 3. Rollback
git revert <commit-hash>
git push origin main
# Auto-redeploy on Vercel/Railway

# 4. Manual restart (Railway)
railway down
railway up
```

### Database Issues

```bash
# 1. Check connection
mongosh "mongodb+srv://user:pass@cluster.mongodb.net/lincy"

# 2. Check backups
# MongoDB Atlas → Backup → Restore

# 3. Restore from backup
# Click "Restore" on specific backup
```

### Email Not Sending

```bash
# 1. Check SendGrid status
# https://sendgrid.com/status

# 2. Verify API key in Railway
railway variables list | grep SENDGRID

# 3. Check email logs
# SendGrid → Email Activity

# 4. Test endpoint
curl -X POST https://api.lincyeyebrows.vn/api/admin/test-email
```

---

## 📞 SUPPORT & RESOURCES

### Vercel Support
- Docs: https://vercel.com/docs
- Discord: https://vercel.com/community
- Status: https://status.vercel.com

### Railway Support
- Docs: https://docs.railway.app
- Discord: https://discord.gg/railway
- Status: https://status.railway.app

### MongoDB Support
- Docs: https://docs.mongodb.com
- Community: https://community.mongodb.com
- Status: https://status.mongodb.com

---

## 🎯 GOING LIVE CHECKLIST

### Week Before
- [ ] Final code review
- [ ] Staging environment test
- [ ] Load testing
- [ ] Security audit
- [ ] Backup existing data (if migration)

### Day Before
- [ ] Double-check DNS configuration
- [ ] Verify all secrets in production
- [ ] Prepare rollback plan
- [ ] Brief team
- [ ] Setup monitoring alerts

### Launch Day
- [ ] Deploy to production
- [ ] Monitor for errors
- [ ] Test all user flows
- [ ] Check analytics working
- [ ] Monitor performance metrics
- [ ] Prepare communication

### After Launch
- [ ] Gather user feedback
- [ ] Monitor error rates
- [ ] Monitor performance
- [ ] Plan post-launch improvements
- [ ] Celebrate! 🎉

---

**Last Updated**: May 2024  
**Version**: 1.0  
**Maintainer**: DevOps Team
