# Lincy Eyebrows Beauty - Installation Guide

## 📋 Prerequisites (Yêu Cầu Trước)

### System Requirements
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (or yarn v4+)
- **Git**: Latest version
- **Operating System**: Windows, macOS, or Linux
- **RAM**: Minimum 4GB
- **Disk Space**: Minimum 5GB free space

### Software to Install
1. **Node.js** - https://nodejs.org/
2. **Git** - https://git-scm.com/
3. **Visual Studio Code** (recommended) - https://code.visualstudio.com/
4. **MongoDB Compass** (optional, for database visualization)
5. **Postman** (optional, for API testing)

---

## 🔧 Initial Setup

### 1. Clone Repository
```bash
# Clone the project
git clone https://github.com/your-org/lincy-eyebrows-beauty.git

# Navigate to project directory
cd lincy-eyebrows-beauty

# Check git branch
git branch -a
git checkout development  # or main branch
```

### 2. Install Node Modules
```bash
# Install dependencies for entire project (monorepo setup)
npm install

# Or install frontend and backend separately

# Frontend
cd frontend
npm install
cd ..

# Backend
cd backend
npm install
cd ..
```

### 3. Verify Installation
```bash
# Check Node version
node --version
# Should output: v18.x.x or higher

# Check npm version
npm --version
# Should output: v9.x.x or higher

# Check if dependencies installed
npm list (showing top-level packages)
```

---

## ⚙️ Environment Setup

### Frontend Environment Variables

**Create file**: `frontend/.env.local`
```env
# API Configuration
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_API_TIMEOUT=10000

# Application
REACT_APP_APP_NAME=Lincy Eyebrows Beauty
REACT_APP_ENVIRONMENT=development

# Analytics
REACT_APP_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
REACT_APP_FACEBOOK_PIXEL_ID=XXXXXXXXX

# Image/File Storage
REACT_APP_CLOUDINARY_NAME=your_cloudinary_name
REACT_APP_CLOUDINARY_UPLOAD_PRESET=your_upload_preset

# Other Services
REACT_APP_GOOGLE_MAPS_API_KEY=your_maps_api_key
```

**Create file**: `frontend/.env.production`
```env
REACT_APP_API_URL=https://api.lincyeyebrows.vn
REACT_APP_ENVIRONMENT=production
# ... other production configs
```

### Backend Environment Variables

**Create file**: `backend/.env.local`
```env
# Server
NODE_ENV=development
PORT=3001
HOST=localhost

# Database
MONGODB_URI=mongodb://localhost:27017/lincy_local
DB_NAME=lincy_eyebrows

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_min_32_chars
JWT_REFRESH_SECRET=your_super_secret_refresh_key
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d

# Email Service
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
EMAIL_FROM=Lincy Beauty <noreply@lincyeyebrows.vn>

# Cloud Storage (Cloudinary)
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend URL
FRONTEND_URL=http://localhost:3000
CORS_ORIGIN=http://localhost:3000

# Logging
LOG_LEVEL=debug

# Session/Redis (optional)
REDIS_URL=redis://localhost:6379

# Payment (optional)
STRIPE_SECRET_KEY=sk_test_xxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxx
```

**Create file**: `backend/.env.production`
```env
NODE_ENV=production
PORT=3001
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/lincy
JWT_SECRET=your_production_jwt_secret
# ... other production configs
```

---

## 🗄️ Database Setup

### MongoDB Setup

#### Option 1: Local MongoDB
```bash
# Install MongoDB Community Edition
# For Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/
# For macOS: brew install mongodb-community
# For Linux: https://docs.mongodb.com/manual/installation/

# Start MongoDB service
# Windows: net start MongoDB
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Verify connection
mongo --version
mongo --eval "db.adminCommand('ping')"
```

#### Option 2: MongoDB Atlas (Cloud)
```bash
# 1. Sign up at https://www.mongodb.com/cloud/atlas
# 2. Create a cluster
# 3. Create database user
# 4. Get connection string
# 5. Update MONGODB_URI in .env

# Example connection string:
# mongodb+srv://username:password@cluster.mongodb.net/lincy?retryWrites=true&w=majority
```

#### Option 3: Docker (Recommended for Development)
```bash
# Install Docker if not installed
# https://www.docker.com/products/docker-desktop

# Start MongoDB in Docker
docker run -d \
  --name lincy-mongodb \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password \
  mongo:latest

# Verify container is running
docker ps

# Connect string (if authentication enabled):
# mongodb://admin:password@localhost:27017/lincy?authSource=admin
```

### Initialize Database Schema & Seeds
```bash
cd backend

# Run migrations (if using migration tools)
npm run migrate

# Or seed initial data
npm run seed:db

# Verify data inserted
# Use MongoDB Compass or mongo shell to check collections
```

---

## 🚀 Running Development Servers

### Start Backend Server
```bash
cd backend

# Install dependencies (if not done)
npm install

# Start development server
npm run dev
# Output: Server running on http://localhost:3001

# In another terminal, watch logs
npm run logs
```

### Start Frontend Development Server (in new terminal)
```bash
cd frontend

# Install dependencies (if not done)
npm install

# Start development server
npm run dev
# Output: Local: http://localhost:3000

# Open browser and navigate to http://localhost:3000
```

### Terminal Setup (Recommended)
```bash
# Option 1: Use 3 terminals
# Terminal 1: MongoDB
mongod

# Terminal 2: Backend
cd backend && npm run dev

# Terminal 3: Frontend
cd frontend && npm run dev

# Option 2: Use tmux or GNU screen
# Terminal 1:
tmux new-session -d -s development

# Create windows
tmux new-window -t development:0 -n backend
tmux new-window -t development:1 -n frontend
tmux new-window -t development:2 -n mongo

# Run commands in each window
tmux send-keys -t development:0 'cd backend && npm run dev' Enter
tmux send-keys -t development:1 'cd frontend && npm run dev' Enter
tmux send-keys -t development:2 'mongod' Enter

# Attach to session
tmux attach-session -t development

# Detach with Ctrl+B then D
```

---

## ✅ Verify Installation

### Backend Verification
```bash
# 1. Check if server is running
curl http://localhost:3001/api/health

# Expected response:
# { "status": "ok", "timestamp": "2024-05-14T10:00:00Z" }

# 2. Test auth endpoint
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "phone": "0123456789",
    "password": "TestPass123"
  }'

# 3. Check database connection
# Logs should show: "MongoDB connected successfully"
```

### Frontend Verification
```bash
# 1. Check if dev server is running
curl http://localhost:3000

# Should return HTML content

# 2. Open browser
# Navigate to http://localhost:3000
# Should see Lincy Eyebrows Beauty homepage

# 3. Check console for errors (F12 > Console)
# No red error messages should appear
```

---

## 🔌 Connect Frontend to Backend

### Verify API Connection
```typescript
// In frontend browser console
fetch('http://localhost:3001/api/services')
  .then(res => res.json())
  .then(data => console.log('Services:', data))
  .catch(err => console.error('Error:', err))
```

### If Connection Fails
1. **Check CORS configuration** in backend:
   ```typescript
   // backend/src/server.ts
   app.use(cors({
     origin: process.env.CORS_ORIGIN,
     credentials: true
   }));
   ```

2. **Verify .env variables**:
   - Frontend: `REACT_APP_API_URL` should be `http://localhost:3001/api`
   - Backend: `CORS_ORIGIN` should be `http://localhost:3000`

3. **Check browser console** (F12):
   - Look for CORS errors
   - Check Network tab to see API requests

4. **Test with Postman**:
   - Import collection: `backend/postman_collection.json`
   - Run requests to verify API works

---

## 📦 Build & Production Setup

### Build Frontend
```bash
cd frontend

# Production build
npm run build

# Output folder: frontend/build or frontend/.next (if Next.js)

# Test production build locally
npm run start
# Visit http://localhost:3000
```

### Build Backend
```bash
cd backend

# Production build
npm run build

# Output folder: backend/dist

# Test production build
NODE_ENV=production npm start
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Port Already in Use
```bash
# Find process using port 3000
# Windows
netstat -ano | findstr :3000

# macOS/Linux
lsof -i :3000

# Kill process
# Windows
taskkill /PID <PID> /F

# macOS/Linux
kill -9 <PID>
```

#### 2. MongoDB Connection Error
```bash
# Check MongoDB is running
# Windows
Get-Service MongoDB

# macOS
brew services list

# Linux
sudo systemctl status mongod

# Verify connection string
# Should be in .env as MONGODB_URI
```

#### 3. Module Not Found Error
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Or use yarn
yarn install --no-cache
```

#### 4. CORS Error
```bash
# Error: "Access to XMLHttpRequest from origin blocked by CORS policy"

# Solution:
# 1. Check CORS_ORIGIN in backend .env
# 2. Verify frontend is at same origin
# 3. Test with curl:
curl -H "Origin: http://localhost:3000" http://localhost:3001/api/services
```

#### 5. Out of Memory Error
```bash
# Increase Node.js memory limit
NODE_OPTIONS=--max-old-space-size=4096 npm run dev
```

#### 6. Email Service Not Working
```bash
# Check email credentials in .env
# For Gmail, use App Password (not regular password)
# Enable "Less secure app access" or use App Passwords

# Test email service
curl -X POST http://localhost:3001/api/admin/send-test-email \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
```

---

## 🔗 Useful Commands

### Development Commands
```bash
# Frontend
npm run dev        # Start dev server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run format     # Format code with Prettier
npm run test       # Run tests
npm run test:e2e   # Run E2E tests

# Backend
npm run dev        # Start dev server with nodemon
npm run build      # Build TypeScript
npm run start      # Start production server
npm run lint       # Run ESLint
npm run format     # Format code
npm run test       # Run tests
npm run migrate    # Run database migrations
npm run seed:db    # Seed initial data
```

### Git Commands
```bash
# Create new branch
git checkout -b feature/your-feature-name

# Commit changes
git add .
git commit -m "feat: add booking functionality"

# Push changes
git push origin feature/your-feature-name

# Create pull request
# Go to GitHub/GitLab and create PR

# Pull latest changes
git pull origin main
```

### Database Commands
```bash
# Backup MongoDB
mongodump --out ./backup/

# Restore MongoDB
mongorestore ./backup/

# Export data
mongoexport --collection services --out services.json

# Import data
mongoimport --collection services --file services.json
```

---

## 📚 Additional Resources

### Documentation Files
- [Frontend Documentation](./FRONTEND.md) - React components, routing, styling
- [Backend Documentation](./BACKEND.md) - API endpoints, models, services
- [Deployment Guide](./DEPLOYMENT.md) - Deploy to production
- [API Documentation](./docs/API_DOCUMENTATION.md) - Complete API reference

### External Resources
- **React Docs**: https://react.dev/
- **Next.js Docs**: https://nextjs.org/docs
- **Express.js Docs**: https://expressjs.com/
- **MongoDB Docs**: https://docs.mongodb.com/
- **Tailwind CSS Docs**: https://tailwindcss.com/docs

### VS Code Extensions (Recommended)
- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- ESLint
- MongoDB for VS Code
- Thunder Client (API testing)
- GitLens

---

## ✨ Quick Start Summary

### 5-Minute Quick Start
```bash
# 1. Clone repo
git clone https://github.com/your-org/lincy-eyebrows-beauty.git
cd lincy-eyebrows-beauty

# 2. Copy environment files
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env.local

# 3. Install dependencies
npm install

# 4. Start services (3 terminals)
# Terminal 1: MongoDB
mongod

# Terminal 2: Backend
cd backend && npm run dev

# Terminal 3: Frontend
cd frontend && npm run dev

# 5. Open browser
# http://localhost:3000
```

---

## 📞 Support & Contact

If you encounter any issues:

1. **Check Troubleshooting section** above
2. **Review documentation** files
3. **Search GitHub issues**
4. **Contact development team**:
   - Email: dev@lincyeyebrows.vn
   - Slack: #dev-support
   - GitHub: Create an issue

---

**Last Updated**: May 2024  
**Installation Version**: 1.0  
**Maintainer**: DevOps Team
