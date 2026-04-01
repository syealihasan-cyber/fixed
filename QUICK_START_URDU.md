# 🚀 Verde Hut - Quick Start Guide (اردو)

## ❌ پرانا مسئلہ

جب آپ admin panel سے کوئی چیز edit کرتے تھے:
- صرف اسی device پر نظر آتی تھی
- دوسرے phone/laptop پر نہیں دکھتی تھی
- کیونکہ سارا ڈیٹا `localStorage` میں save ہوتا تھا

## ✅ نیا حل

اب سارا ڈیٹا **MongoDB Database** میں save ہوگا:
- **تمام devices** پر نظر آئے گا
- **Real-time sync** ہوگا
- **کبھی ضائع نہیں ہوگا**

---

## 📋 3 آسان Steps

### Step 1: MongoDB Database بناؤ (5 منٹ)

1. جاؤ: https://www.mongodb.com/cloud/atlas/register
2. Free account بناؤ
3. Free cluster بناؤ (M0 tier - بالکل free)
4. Database user بناؤ
5. Connection string کاپی کرو

### Step 2: Backend Deploy کرو Railway پر (10 منٹ)

1. جاؤ: https://railway.app
2. نیا project بناؤ
3. GitHub connect کرو
4. Root Directory set کرو: `server`
5. یہ variables ڈالو:
   ```
   MONGODB_URI=اپنا_connection_string
   JWT_SECRET=کوئی_بھی_لمبا_random_لفظ
   FRONTEND_URL=اپنی_frontend_url
   NODE_ENV=production
   ```
6. Deploy بٹن دباؤ

Railway آپ کو ایک URL دے گا جیسے:
```
https://verdehut-backend-production.up.railway.app
```

### Step 3: Frontend Update کرو (2 منٹ)

اپنی `.env` فائل میں یہ ڈالو:
```env
VITE_API_URL=https://verdehut-backend-production.up.railway.app/api
```

---

## 🎯 Test کیسے کریں؟

1. **Laptop** پر ویب سائٹ کھولیں
2. **Admin panel** میں جا کر کوئی چیز edit کریں
3. **Phone** پر ویب سائٹ کھولیں
4. **دیکھیں!** وہی change نظر آئے گی! ✨

---

## 📁 کیا کیا بنا ہے؟

### Backend Server (`/server`)
✅ پورا API server تیار ہے
✅ MongoDB connection ready ہے
✅ ساری APIs بنی ہیں:
- Login/Logout
- Website data edit
- Menu items add/remove
- Reservations manage
- Time slots manage
- Image upload
- Backup/Restore

### Frontend API (`src/lib/api.ts`)
✅ ساری API calls ready ہیں
✅ Automatic token management
✅ File upload support

### Documentation
✅ `BACKEND_SETUP_GUIDE.md` - تفصیلی guide
✅ `COMPLETE_SOLUTION_SUMMARY.md` - مکمل خلاصہ
✅ `server/README.md` - Backend guide

---

## 🔐 Default Login

```
Username: admin
Password: admin123
```

**⚠️ پہلی بار login کے بعد password ضرور بدل لیں!**

---

##  URLs

Deploy کرنے کے بعد:

**Backend API:**
```
https://your-app-production.up.railway.app
```

**Frontend:**
```
https://your-app-production.up.railway.app
```

**Database:**
```
MongoDB Atlas (cloud میں)
```

---

## 💡 اہم باتیں

### پہلے (localStorage):
- ❌ ڈیٹا صرف ایک device پر
- ❌ کوئی sync نہیں
- ❌ Cache clear کرنے سے ضائع
- ❌ Multiple users نہیں

### اب (Backend + Database):
- ✅ ڈیٹا تمام devices پر
- ✅ Real-time sync
- ✅ ہمیشہ محفوظ
- ✅ Multiple admins
- ✅ Production ready

---

## 🎯 اب کیا کریں؟

### فوری (آج):
1. ✅ MongoDB Atlas account بناؤ
2. ✅ Backend Railway پر deploy کرو
3. ✅ Frontend `.env` update کرو
4. ✅ Test کرو multiple devices پر

### اس ہفتے:
1. ✅ Default password بدل دو
2. ✅ ساری images اپنی لگا لو
3. ✅ Menu items اپنی ڈال لو
4. ✅ Contact info update کر لو

---

## 🚨 اگر کوئی مسئلہ ہو

### "MongoDB connect نہیں ہو رہا"
- MONGODB_URI چیک کریں
- Password میں special characters ہیں تو URL encode کریں
- MongoDB Atlas میں IP whitelist `0.0.0.0/0` کریں

### "CORS Error آ رہا ہے"
- Backend `.env` میں FRONTEND_URL update کریں
- یہ آپ کی frontend domain سے match ہونا چاہیے

### "401 Unauthorized آ رہا ہے"
- Browser localStorage clear کریں
- دوبارہ login کریں

### "Changes ابھی بھی sync نہیں ہو رہیں"
- VITE_API_URL چیک کریں
- Browser console (F12) میں errors دیکھیں
- Backend `/api/health` کھول کر دیکھیں

---

## 📞 Test کریں API

Backend deploy کرنے کے بعد یہ URL کھولیں:
```
https://your-backend.up.railway.app/api/health
```

یہ نظر آنا چاہیے:
```json
{
  "status": "OK",
  "message": "Verde Hut API is running"
}
```

---

## 🎉 Final Result

جب سب کچھ setup ہو جائے گا:

```
آپ laptop سے edit کریں گے
        ↓
   Backend API
        ↓
   MongoDB Database
        ↓
آپ کے phone پر نظر آئے گا! ✨
```

**localStorage کا مسئلہ ہمیشہ کے لیے ختم!** 🎯

---

## 📚 مزید مدد

تفصیلی guides پڑھیں:
- `BACKEND_SETUP_GUIDE.md` - English detailed guide
- `COMPLETE_SOLUTION_SUMMARY.md` - مکمل خلاصہ
- `server/README.md` - Backend documentation

---

**چلو شروع کرتے ہیں!** 🚀

کوئی سوال ہو تو پوچھیں!
