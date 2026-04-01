# 🚀 Complete Deployment Guide for Verde Hut

## 📋 Overview

This guide will help you deploy both the frontend and backend to Railway with a proper SQLite database that persists across all devices.

---

## 🎯 Step-by-Step Deployment

### Step 1: Prepare Your GitHub Repository

1. **Make sure all files are committed:**
```bash
git add .
git commit -m "Complete backend with SQLite"
git push origin main
```

2. **Your repository should have this structure:**
```
├── src/                    # Frontend React code
├── public/                 # Static files
├── server/                 # Backend API
│   ├── index.js           # Main server file
│   ├── package.json       # Backend dependencies
│   └── .env               # Backend environment (DO NOT commit)
├── package.json           # Frontend dependencies
├── .env.example           # Frontend env template
└── DEPLOYMENT_INSTRUCTIONS.md
```

---

### Step 2: Deploy Backend to Railway

1. **Go to Railway.app** and login
2. **Create a new project**
3. **Deploy from GitHub:**
   - Click "New" → "GitHub Repo"
   - Select your repository
   - **Important:** Set Root Directory to `server`

4. **Configure Environment Variables:**
   ```
   PORT=5000
   NODE_ENV=production
   DB_PATH=./data/database.sqlite
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=admin123
   SESSION_SECRET=your-super-secret-key-change-this
   RATE_LIMIT_MAX=100
   RATE_LIMIT_WINDOW_MS=90000
   FRONTEND_URL=*
   ```

5. **Deploy:**
   - Railway will automatically detect `package.json` in `server/` folder
   - Click "Deploy"
   - Wait for deployment to complete

6. **Get your backend URL:**
   - After deployment, Railway will give you a URL like:
   - `https://verde-hut-backend-production.up.railway.app`
   - **Copy this URL** - you'll need it for the frontend

---

### Step 3: Deploy Frontend to Railway

1. **In the same Railway project:**
   - Click "New" → "GitHub Repo" again
   - Select the same repository
   - **Important:** Keep Root Directory empty (uses root of repo)

2. **Configure Environment Variables:**
   ```
   VITE_API_URL=https://your-backend-url.railway.app/api
   ```
   (Replace with your actual backend URL from Step 2)

3. **Build Settings:**
   - Build Command: `npm run build`
   - Start Command: `npx serve dist`
   - Install Command: `npm install`

4. **Deploy:**
   - Click "Deploy"
   - Wait for deployment to complete

5. **Get your frontend URL:**
   - Railway will give you a URL like:
   - `https://verde-hut-production.up.railway.app`

---

### Step 4: Test Everything

1. **Open your frontend URL** in a browser
2. **Go to admin panel:** `https://your-frontend-url.com/admin`
3. **Login with:**
   - Username: `admin`
   - Password: `admin123`

4. **Test from multiple devices:**
   - Make a change in admin panel (e.g., update hero heading)
   - Open the website on your phone
   - The change should be visible immediately! ✅

5. **Test reservations:**
   - Create a reservation from the frontend
   - Check admin panel → Reservations tab
   - It should appear there! ✅

---

## 🔧 Troubleshooting

### Problem: Changes not showing on other devices

**Solution:**
1. Make sure `VITE_API_URL` is set correctly in frontend
2. Check that backend is running and accessible
3. Clear browser cache and try again
4. Check Railway logs for errors

### Problem: Can't login to admin panel

**Solution:**
1. Check backend logs in Railway
2. Verify `ADMIN_USERNAME` and `ADMIN_PASSWORD` environment variables
3. Try resetting password by deleting the database (only in development)

### Problem: Images not uploading

**Solution:**
1. Check that `uploads/` folder exists in backend
2. Verify file size is under 5MB
3. Check Railway logs for upload errors

### Problem: Database resets after deploy

**Solution:**
1. Make sure `DB_PATH=./data/database.sqlite` is set
2. Railway should persist the `./data` folder
3. If still resetting, consider using Railway's PostgreSQL addon

---

## 📊 How It Works

```
┌─────────────┐
│   User on   │
│   Laptop    │
└──────┬──────┘
       │
       │ Makes change in Admin Panel
       ▼
┌─────────────────────────────────┐
│         Frontend (React)        │
│  Calls: POST /api/items         │
└──────┬──────────────────────────┘
       │
       │ HTTP Request
       ▼
┌─────────────────────────────────┐
│      Backend API (Express)      │
│  Receives request, validates    │
└──────┬──────────────────────────┘
       │
       │ SQL Query
       ▼
┌─────────────────────────────────┐
│   SQLite Database               │
│   ./data/database.sqlite        │
│   Stores all data permanently   │
└──────┬──────────────────────────┘
       │
       │ Data saved
       ▼
┌─────────────┐
│   User on   │
│   Phone     │
│             │
│ Opens site  │
│ Fetches from│
│ Database    │
│             │
│ Sees the    │
│ same data!  │
└─────────────┘
```

---

## 🔐 Security Best Practices

1. **Change default password immediately:**
   - Login to admin panel
   - Go to Users tab
   - Change password from `admin123`

2. **Use strong SESSION_SECRET:**
   - Generate a random string
   - Update in Railway environment variables

3. **Enable HTTPS:**
   - Railway provides HTTPS automatically
   - Make sure your URLs use `https://`

4. **Regular backups:**
   - Use the Backup tab in admin panel
   - Download backups regularly
   - Store them safely

---

## 📈 Monitoring

1. **Check Railway logs:**
   - Go to your Railway project
   - Click on "Deployments"
   - View real-time logs

2. **Health check endpoint:**
   - Visit: `https://your-backend-url.com/api/health`
   - Should return: `{"status": "ok"}`

3. **Monitor database size:**
   - SQLite file grows with data
   - Railway has storage limits
   - Clean up old reservations periodically

---

## 🎉 Success Checklist

- [ ] Backend deployed on Railway
- [ ] Frontend deployed on Railway
- [ ] `VITE_API_URL` set correctly
- [ ] Can login to admin panel
- [ ] Changes visible on multiple devices
- [ ] Reservations working
- [ ] Image uploads working
- [ ] Backup/Restore working
- [ ] Password changed from default

---

## 📞 Support

If you encounter any issues:

1. Check Railway logs first
2. Verify all environment variables
3. Test backend API directly: `https://your-backend-url.com/api/health`
4. Clear browser cache
5. Try incognito mode

---

**Congratulations! Your Verde Hut website is now fully deployed with a real backend database!** 🎊

All changes will now sync across all devices worldwide! 🌍✨
