# 🌿 Verde Hut - Premium Lounge & Cafe

**A modern, SEO-optimized restaurant website with full admin panel, real-time editing, and backup capabilities.**

---

## ✨ Features

### 🎨 Frontend
- ✅ Modern, responsive design
- ✅ Smooth animations and transitions
- ✅ Custom cursor effects on menu items
- ✅ Lazy loading images
- ✅ Mobile-first approach
- ✅ Fast page load times

### 🛠️ Admin Panel (`/admin`)
- ✅ Secure login system
- ✅ Real-time content editing
- ✅ Image upload (browse or URL)
- ✅ Menu management (add/remove/edit items)
- ✅ Reservation management
- ✅ Time slot management
- ✅ Backup & restore system
- ✅ User management
- ✅ Password change functionality

### 📊 SEO Optimized
- ✅ Complete meta tags
- ✅ Open Graph tags
- ✅ Twitter Cards
- ✅ Structured data (Schema.org)
- ✅ XML sitemap
- ✅ Robots.txt
- ✅ Canonical URLs
- ✅ Semantic HTML
- ✅ Fast loading speed
- ✅ Mobile-friendly

### 💾 Data Management
- ✅ LocalStorage persistence
- ✅ JSON backup files
- ✅ One-click backup creation
- ✅ Easy restore from backup
- ✅ No data loss on deployment

---

## 🚀 Quick Start

### Development
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173
```

### Production Build
```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Start production server
npm start
```

---

## 🔐 Admin Access

**Default Credentials:**
- **Username:** `admin`
- **Password:** `admin123`

**⚠️ Important:** Change the default password immediately after first login!

### Access Admin Panel
```
https://your-domain.com/admin
```

---

## 📁 Project Structure

```
verde-hut/
├── public/
│   ├── sitemap.xml          # SEO sitemap
│   ├── robots.txt           # Crawler instructions
│   ├── site.webmanifest     # PWA manifest
│   └── favicon.svg          # Site favicon
├── src/
│   ├── components/          # React components
│   ├── lib/
│   │   └── casaDb.ts       # Database logic
│   ├── utils/
│   │   ├── cn.ts           # Utility functions
│   │   └── seo.ts          # SEO utilities
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── index.html              # HTML template with SEO
├── package.json            # Dependencies
├── vite.config.ts          # Vite configuration
├── SEO_GUIDE.md            # SEO documentation
├── IMAGE_OPTIMIZATION.md   # Image guidelines
└── DEPLOYMENT_GUIDE.md     # Deployment instructions
```

---

## 🎯 SEO Implementation

### Meta Tags
All essential meta tags are included in `index.html`:
- Title and description
- Keywords
- Open Graph (Facebook, LinkedIn)
- Twitter Cards
- Canonical URL
- Robots directives

### Structured Data
Three types of schema.org markup:
1. **Restaurant** - Business information
2. **LocalBusiness** - Local SEO
3. **BreadcrumbList** - Navigation structure

### Sitemap
Located at `/sitemap.xml`:
- All important pages
- Priority settings
- Update frequency

### Robots.txt
Located at `/robots.txt`:
- Allows search engines
- Blocks admin panel
- Blocks spam bots

---

## 📸 Image Management

### Upload Images
1. Go to Admin Panel
2. Navigate to section (Hero, Story, Menu)
3. Click "Browse Image"
4. Select optimized image
5. Save changes

### Image Requirements
- **Hero:** 1920x1080px, < 300KB
- **Menu Items:** 800x600px, < 150KB
- **Gallery:** 1200x800px, < 200KB
- **Format:** WebP or JPG

### Optimization Tools
- TinyPNG: https://tinypng.com/
- Squoosh: https://squoosh.app/

---

## 💾 Backup System

### Create Backup
1. Go to Admin Panel → Backup tab
2. Click "Create Backup"
3. Download the JSON file
4. Store safely (Google Drive, Dropbox)

### Restore Backup
1. Go to Admin Panel → Backup tab
2. Click "Upload Backup"
3. Select your backup file
4. Choose from list
5. Click "Restore Selected"

### Backup Frequency
- **Weekly:** Automatic reminder
- **Before Changes:** Always backup first
- **After Updates:** Backup new content

---

## 🌐 Deployment

### Deploy to Railway

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Update content"
   git push origin main
   ```

2. **Connect to Railway**
   - Go to https://railway.app
   - Deploy from GitHub repo
   - Select your repository

3. **Configure**
   - Build: `npm run build`
   - Start: `npx serve dist -s`

4. **Deploy**
   - Automatic deployment on push
   - Free SSL included
   - Custom domain support

### Other Platforms
- ✅ Vercel
- ✅ Netlify
- ✅ Render
- ✅ Heroku

---

## 🔧 Customization

### Change Branding
Edit `index.html`:
```html
<title>Your Cafe Name - Tagline</title>
<meta name="description" content="Your description" />
```

### Update Colors
Edit `src/index.css`:
```css
:root {
  --primary-color: #your-color;
  --accent-color: #your-accent;
}
```

### Add New Sections
Edit `src/App.tsx`:
1. Add new state
2. Create component
3. Add to render
4. Add admin controls

---

## 📊 Analytics

### Google Analytics
Add your GA4 ID in `index.html`:
```html
<script>
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Google Tag Manager
Add GTM container in `index.html`:
```html
<script>
  // GTM code here
</script>
```

### Facebook Pixel
Add pixel code in `index.html`:
```html
<script>
  // Facebook pixel code
</script>
```

---

## 🛡️ Security

### Best Practices
- ✅ Change default admin password
- ✅ Use strong passwords
- ✅ Regular backups
- ✅ Keep dependencies updated
- ✅ HTTPS enabled (Railway provides)

### Admin Panel Protection
- Login required
- Session management
- Password hashing
- Logout functionality

---

## 📱 Mobile Optimization

- Responsive design (all screen sizes)
- Touch-friendly buttons
- Fast mobile load times
- PWA ready
- App-like experience

---

## 🎨 Design System

### Colors
- **Primary:** `#1c1917` (Stone 950)
- **Accent:** `#d4a574` (Gold/Beige)
- **Success:** `#22c55e` (Green)
- **Error:** `#ef4444` (Red)

### Typography
- **Headings:** Bold, uppercase
- **Body:** Clean, readable
- **Accent:** Italic, script font

### Spacing
- Consistent padding/margins
- Grid-based layout
- Mobile-first breakpoints

---

## 🐛 Troubleshooting

### Admin Panel Not Loading
1. Clear browser cache
2. Check console for errors
3. Verify route is `/admin`
4. Try incognito mode

### Images Not Showing
1. Check image format
2. Verify file size
3. Clear browser cache
4. Re-upload image

### Backup Not Restoring
1. Check file format (must be JSON)
2. Verify file is not corrupted
3. Try different browser
4. Check console for errors

### Site Slow
1. Optimize images
2. Clear browser cache
3. Check network speed
4. Review console for errors

---

## 📚 Documentation

- **SEO Guide:** `SEO_GUIDE.md`
- **Image Optimization:** `IMAGE_OPTIMIZATION.md`
- **Deployment:** `DEPLOYMENT_GUIDE.md`

---

## 🤝 Support

### Resources
- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Railway Docs](https://docs.railway.app)

### Common Issues
See [Troubleshooting](#-troubleshooting) section

---

## 📄 License

This project is proprietary. All rights reserved.

---

## 🎉 Credits

Built with:
- React 18
- Vite 5
- Tailwind CSS 3
- TypeScript
- Railway (Hosting)

---

## 📞 Contact

For questions or support:
- Email: hello@verdehut.com
- Website: https://verdehut.com

---

**Version:** 1.0.0  
**Last Updated:** January 2024

---

Made with ❤️ for Verde Hut
