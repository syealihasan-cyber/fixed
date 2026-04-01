# 🚀 Complete Backend Setup Guide for Verde Hut

## ⚠️ IMPORTANT: Read This First

Your current problem: **Changes only appear on the same device** because data is stored in `localStorage`.

**Solution:** Move all data storage to MongoDB database accessed via backend API.

---

## 📋 Step-by-Step Setup

### Step 1: Create MongoDB Database (FREE)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for free account
3. Create a **FREE** cluster (M0 tier)
4. Create database user:
   - Username: `verdehut_admin`
   - Password: (save this securely!)
5. Whitelist IP: `0.0.0.0/0` (allow all IPs for Railway)
6. Get connection string (looks like):
   ```
   mongodb+srv://verdehut_admin:<password>@cluster0.xxxxx.mongodb.net/verdehut?retryWrites=true&w=majority
   ```
7. Replace `<password>` with your actual password

### Step 2: Setup Backend Server

The backend code is already created in `server/` folder.

#### 2.1 Install Dependencies

```bash
cd server
npm install
```

#### 2.2 Create .env File

Create `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://verdehut_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/verdehut?retryWrites=true&w=majority
JWT_SECRET=verde-hut-super-secret-key-change-this-2024
FRONTEND_URL=https://your-railway-url.up.railway.app
NODE_ENV=production
```

### Step 3: Deploy Backend on Railway

#### Option A: Deploy Backend Separately (Recommended)

1. **Create new Railway project** for backend only
2. **Connect GitHub** repository
3. **Root Directory**: Set to `server`
4. **Add Environment Variables**:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `FRONTEND_URL`
   - `NODE_ENV=production`
5. **Deploy** - Railway will automatically run `npm start`

You'll get a URL like:
```
https://verdehut-backend-production.up.railway.app
```

#### Option B: Deploy Both Together (Monorepo)

If you want frontend and backend in same Railway project:

1. **Railway Project Settings**:
   - Set root to project root
2. **Add Build Command**:
   ```bash
   cd server && npm install && cd .. && npm install && npm run build
   ```
3. **Add Start Command**:
   ```bash
   cd server && npm start
   ```
4. **Add Environment Variables** (same as above)

### Step 4: Update Frontend

Update your frontend `.env` file:

```env
VITE_API_URL=https://verdehut-backend-production.up.railway.app/api
```

### Step 5: Update Frontend Code to Use API

The `src/lib/api.ts` file is already created. Now update `src/App.tsx` to use it.

**Key Changes Needed:**

1. **Import API service:**
```typescript
import api from './lib/api';
```

2. **Replace all localStorage calls with API calls:**

**Before (localStorage):**
```typescript
const data = JSON.parse(localStorage.getItem('verdehut-editor-db-v1') || '{}');
```

**After (API):**
```typescript
const response = await api.getWebsiteData();
const data = response.data;
```

3. **Update save functions:**

**Before:**
```typescript
localStorage.setItem('verdehut-editor-db-v1', JSON.stringify(data));
```

**After:**
```typescript
await api.updateWebsiteData(data);
```

4. **Update login:**

**Before:**
```typescript
localStorage.setItem('adminUser', JSON.stringify(user));
```

**After:**
```typescript
const response = await api.login(username, password);
// Token is automatically saved by api service
```

---

## 🔄 How It Works Now

### Before (localStorage):
```
User makes change → Saved to browser localStorage → Only visible on that browser
```

### After (Backend + MongoDB):
```
User makes change → Sent to backend API → Saved to MongoDB → Visible on ALL devices
```

---

## 🎯 Quick Test

1. **Deploy backend** on Railway
2. **Update frontend** `.env` with backend URL
3. **Deploy frontend** on Railway
4. **Open website** on your laptop
5. **Make a change** in admin panel
6. **Open website** on your phone
7. **See the change!** ✨

---

## 📁 File Structure

```
verde-hut/
├── server/                    # Backend (NEW)
│   ├── index.js              # Main server file
│   ├── models/
│   │   └── WebsiteData.js    # Database models
│   ├── package.json
│   ├── .env                  # Environment variables
│   └── README.md
├── src/
│   ├── lib/
│   │   ├── api.ts            # API service (NEW)
│   │   └── db.ts             # Old localStorage (REMOVE AFTER MIGRATION)
│   └── App.tsx               # Update to use api.ts
├── .env                       # Frontend env (UPDATE VITE_API_URL)
└── BACKEND_SETUP_GUIDE.md    # This file
```

---

## 🔐 Security Checklist

- ✅ Change default admin password immediately
- ✅ Use strong JWT_SECRET (32+ characters)
- ✅ Enable MongoDB IP whitelist in production
- ✅ Use HTTPS (Railway provides this automatically)
- ✅ Never commit `.env` files to GitHub

---

## 🐛 Troubleshooting

### "Cannot connect to MongoDB"
- Check MONGODB_URI is correct
- Ensure password doesn't have special characters (URL encode if needed)
- Check IP whitelist in MongoDB Atlas

### "CORS Error"
- Update FRONTEND_URL in backend .env
- Make sure it matches your frontend domain exactly

### "401 Unauthorized"
- Token might be expired
- Clear localStorage and login again
- Check JWT_SECRET matches

### "Changes still not syncing"
- Make sure VITE_API_URL points to backend
- Check browser console for API errors
- Verify backend is running (visit /api/health)

---

## 📊 Migration Plan

### Phase 1: Setup Backend (1-2 hours)
- [ ] Create MongoDB Atlas account
- [ ] Deploy backend on Railway
- [ ] Test API endpoints

### Phase 2: Update Frontend (2-3 hours)
- [ ] Import api.ts in App.tsx
- [ ] Replace localStorage calls with API calls
- [ ] Test each admin panel feature

### Phase 3: Testing (1 hour)
- [ ] Test on multiple devices
- [ ] Test all CRUD operations
- [ ] Test image uploads
- [ ] Test reservations system

### Phase 4: Go Live! 🚀
- [ ] Deploy updated frontend
- [ ] Monitor logs
- [ ] Celebrate! 🎉

---

## 💡 Pro Tips

1. **Keep backend and frontend separate** - Easier to scale and debug
2. **Use Railway variables** - Don't hardcode URLs
3. **Monitor MongoDB usage** - Free tier has limits
4. **Backup regularly** - Use the backup API endpoint
5. **Enable MongoDB backups** - Atlas has automatic backups

---

## 📞 Need Help?

Check these logs:

**Backend logs (Railway):**
```bash
# In Railway dashboard → Deployments → View Logs
```

**Frontend logs:**
```bash
# Browser Console (F12)
```

**Database:**
```bash
# MongoDB Atlas → Collections → View data
```

---

## ✅ Success Indicators

You'll know it's working when:
- ✅ API health check returns OK: `https://your-backend.up.railway.app/api/health`
- ✅ Login works and saves token
- ✅ Changes appear on multiple devices
- ✅ No localStorage calls in console
- ✅ All API calls return 200 OK

---

**Ready to eliminate the localStorage problem forever!** 🎯

Let me know if you need help with any step!
