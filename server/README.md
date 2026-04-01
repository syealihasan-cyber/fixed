# Verde Hut Backend API

Complete backend API for Verde Hut Restaurant website with MongoDB database.

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Create Environment File

Create `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/verdehut?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
FRONTEND_URL=https://your-frontend-domain.com
NODE_ENV=production
```

### 3. MongoDB Setup

#### Option A: MongoDB Atlas (Recommended for Production)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Replace username, password, and cluster in MONGODB_URI

#### Option B: Local MongoDB (Development)

```bash
# Install MongoDB locally
# Then use:
MONGODB_URI=mongodb://localhost:27017/verdehut
```

### 4. Run the Server

#### Development Mode:
```bash
npm run dev
```

#### Production Mode:
```bash
npm start
```

Server will start on `http://localhost:5000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - Login admin user
- `POST /api/auth/register` - Create new admin (superadmin only)
- `PUT /api/auth/change-password` - Change password
- `GET /api/auth/users` - Get all users (superadmin only)

### Website Data
- `GET /api/website-data` - Get all website content
- `PUT /api/website-data` - Update website content (auth required)

### Time Slots
- `GET /api/slots` - Get all time slots
- `POST /api/slots` - Create new slot (auth required)
- `DELETE /api/slots/:id` - Delete slot (auth required)

### Reservations
- `GET /api/reservations` - Get all reservations (auth required)
- `POST /api/reservations` - Create reservation (public)
- `PUT /api/reservations/:id` - Update reservation status (auth required)
- `DELETE /api/reservations/:id` - Delete reservation (auth required)

### File Upload
- `POST /api/upload` - Upload image file (auth required)

### Backup
- `GET /api/backup` - Create backup (auth required)
- `POST /api/backup/restore` - Restore backup (auth required)

### Health Check
- `GET /api/health` - Check API status

## 🔐 Default Admin Credentials

```
Username: admin
Password: admin123
```

**⚠️ IMPORTANT:** Change the default password immediately after first login!

## 🌐 Deploy on Railway

### 1. Push to GitHub

```bash
# Make sure server folder is in your repository
git add server/
git commit -m "Add backend server"
git push origin main
```

### 2. Connect to Railway

1. Go to [Railway.app](https://railway.app)
2. Create new project
3. Deploy from GitHub
4. Select your repository

### 3. Add Environment Variables

In Railway dashboard, add these variables:
- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - Random secure string
- `FRONTEND_URL` - Your frontend URL
- `NODE_ENV` - production

### 4. Set Start Command

Railway will automatically detect `package.json` and use `npm start`

### 5. Get Your URL

Railway will provide a URL like:
```
https://your-app-production.up.railway.app
```

## 🔗 Frontend Integration

Update your frontend `.env` file:

```env
VITE_API_URL=https://your-app-production.up.railway.app/api
```

The frontend will automatically use the backend API instead of localStorage.

## 📊 Database Structure

### Collections:
- `websitedatas` - All website content (hero, menu, beverages, etc.)
- `timeslots` - Available time slots for reservations
- `reservations` - Customer reservations
- `adminusers` - Admin user accounts

## 🔒 Security Features

- JWT authentication
- Password hashing with bcrypt
- Rate limiting (100 requests per 15 minutes)
- CORS protection
- File upload validation
- Protected admin routes

## 📝 Important Notes

1. **All data is now stored in MongoDB** - No more localStorage
2. **Changes sync across all devices** - Real-time data consistency
3. **Backup system still works** - Download/restore full database
4. **Image uploads** - Stored on server, accessible via URL
5. **Auto-initialization** - Default data created on first run

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Check your MONGODB_URI is correct
# Ensure your IP is whitelisted in MongoDB Atlas
```

### Port Already in Use
```bash
# Change PORT in .env file
PORT=5001
```

### JWT Token Issues
```bash
# Clear browser localStorage
# Re-login to get new token
```

## 📞 Support

For issues or questions, check the logs:
```bash
# Railway logs
railway logs

# Local logs
# Check terminal output
```

---

**Backend is now ready for production deployment!** 🚀
