# Deployment Guide - Verde Hut on Railway

## 🚀 Deploy to Railway

### Prerequisites
- GitHub account
- Railway account (https://railway.app)
- Git installed on your computer

---

## Step-by-Step Deployment

### 1. Prepare Your Code

```bash
# Make sure all changes are committed
git add .
git commit -m "SEO optimization and performance improvements"
```

### 2. Push to GitHub

```bash
# If you haven't created a repo yet
git remote add origin https://github.com/yourusername/verde-hut.git
git branch -M main
git push -u origin main

# If repo already exists
git push origin main
```

### 3. Deploy on Railway

1. **Go to Railway**
   - Visit https://railway.app
   - Sign in with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose `verde-hut` repository

3. **Configure Build Settings**
   - Build Command: `npm run build`
   - Start Command: `npx serve dist -s`
   - Node Version: 18.x or higher

4. **Add Environment Variables** (if needed)
   ```
   NODE_ENV=production
   PORT=3000
   ```

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (~2-3 minutes)

---

## 📝 Post-Deployment Tasks

### 1. Update URLs in Code

Edit `index.html` and replace:
```html
<!-- Change from -->
<link rel="canonical" href="https://verdehut.com/" />
<meta property="og:url" content="https://verdehut.com/" />

<!-- To your Railway URL -->
<link rel="canonical" href="https://your-project.railway.app/" />
<meta property="og:url" content="https://your-project.railway.app/" />
```

Or better, use environment variables:
```javascript
const baseUrl = import.meta.env.VITE_BASE_URL || 'https://your-project.railway.app';
```

### 2. Update Sitemap

Edit `public/sitemap.xml`:
```xml
<!-- Change all occurrences -->
<loc>https://verdehut.com/</loc>
<!-- To -->
<loc>https://your-project.railway.app/</loc>
```

### 3. Update Robots.txt

Edit `public/robots.txt`:
```
Sitemap: https://your-project.railway.app/sitemap.xml
```

### 4. Set Up Custom Domain (Optional)

1. Buy domain from Namecheap/GoDaddy
2. In Railway dashboard:
   - Go to Settings → Domains
   - Add your custom domain
   - Follow DNS configuration instructions
3. Update all URLs to use custom domain

---

## 🔧 Railway Configuration

### railway.toml
Create `railway.toml` in root:

```toml
[build]
builder = "NIXPACKS"
buildCommand = "npm run build"

[deploy]
startCommand = "npx serve dist -s"
restartPolicyType = "ON_FAILURE"
restartPolicyMaxRetries = 10
```

### nixpacks.toml
Create `nixpacks.toml` in root:

```toml
[phases.setup]
nixPkgs = ["nodejs-18_x"]

[phases.install]
cmds = ["npm ci"]

[phases.build]
cmds = ["npm run build"]

[start]
cmd = "npx serve dist -s"
```

---

## 📊 Install Production Server

```bash
npm install -S serve
```

Update `package.json`:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "start": "npx serve dist -s"
  }
}
```

---

## 🔄 Continuous Deployment

Railway automatically deploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update menu items"
git push origin main

# Railway will automatically rebuild and deploy
```

---

## 🛡️ Backup Strategy

### Before Deployment
1. Create backup from admin panel
2. Download backup file
3. Store in safe location (Google Drive, Dropbox)

### After Deployment
1. Test all functionality
2. Upload backup if needed
3. Verify data persistence

### Regular Backups
- Weekly automatic backups
- Before any major changes
- After adding new menu items

---

## 📈 Monitor Performance

### Railway Dashboard
- View logs
- Monitor resource usage
- Check deployment history
- View metrics

### Google PageSpeed
- Test your Railway URL
- Aim for 90+ score
- Fix any issues

### Search Console
- Add property
- Submit sitemap
- Monitor indexing

---

## 🔒 Security Best Practices

### Environment Variables
Never commit sensitive data:
```bash
# Add to .gitignore
.env
.env.local
.env.production
```

### Admin Panel Security
1. Change default password immediately
2. Use strong passwords
3. Enable 2FA if available
4. Regular password updates

### HTTPS
Railway provides HTTPS automatically:
- ✅ SSL certificate included
- ✅ Auto-renewal
- ✅ HTTPS redirect

---

## 🐛 Troubleshooting

### Build Fails
1. Check build logs in Railway
2. Verify `npm run build` works locally
3. Check Node.js version compatibility
4. Clear cache and rebuild

### Site Not Loading
1. Check deployment logs
2. Verify start command
3. Check port configuration
4. Test locally with `npm run preview`

### Images Not Loading
1. Check image paths
2. Verify image format support
3. Check file size limits
4. Clear browser cache

### Database Issues
1. Create new backup
2. Upload backup file
3. Restore from backup
4. Check localStorage in browser

---

## 📱 Testing Checklist

### Before Going Live
- [ ] Homepage loads correctly
- [ ] All sections visible
- [ ] Menu items display properly
- [ ] Reservation form works
- [ ] Admin panel accessible
- [ ] Images load correctly
- [ ] Mobile responsive
- [ ] Contact information correct
- [ ] Social links work
- [ ] No console errors

### SEO Testing
- [ ] Meta tags present
- [ ] Structured data valid
- [ ] Sitemap accessible
- [ ] Robots.txt correct
- [ ] Canonical URL set
- [ ] OG tags working
- [ ] Twitter cards working

### Performance Testing
- [ ] Page load < 3 seconds
- [ ] Images optimized
- [ ] No large files
- [ ] Gzip enabled
- [ ] Cache headers set

---

## 🎯 Go Live Checklist

- [ ] All tests passed
- [ ] SEO implemented
- [ ] Backup created
- [ ] Analytics configured
- [ ] Search Console set up
- [ ] Social media updated
- [ ] Google My Business claimed
- [ ] Team trained on admin panel
- [ ] Monitoring set up
- [ ] Launch announcement ready

---

## 📞 Support Resources

### Railway Documentation
- https://docs.railway.app

### Vite Documentation
- https://vitejs.dev

### React Documentation
- https://react.dev

### SEO Resources
- Google Search Central
- Moz Beginner's Guide
- Ahrefs Blog

---

**Deployment Time:** ~10-15 minutes
**Difficulty:** Easy
**Cost:** Free tier available

Happy Deploying! 🚀
