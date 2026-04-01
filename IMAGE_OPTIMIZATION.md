# Image Optimization Guide for Verde Hut

## 📸 Image Requirements

### Hero Section
- **Dimensions:** 1920x1080px (16:9 ratio)
- **Format:** WebP or JPG
- **File Size:** < 300KB
- **Quality:** 80-85%

### Menu Items
- **Dimensions:** 800x600px (4:3 ratio)
- **Format:** WebP or JPG
- **File Size:** < 150KB
- **Quality:** 75-80%

### Gallery/Story Images
- **Dimensions:** 1200x800px (3:2 ratio)
- **Format:** WebP or JPG
- **File Size:** < 200KB
- **Quality:** 80%

### Logo/Favicon
- **Logo:** 500x500px (PNG with transparency)
- **Favicon:** 512x512px (PNG)
- **OG Image:** 1200x630px (JPG)

---

## 🛠️ Image Optimization Tools

### Free Tools
1. **TinyPNG** - https://tinypng.com/
2. **Squoosh** - https://squoosh.app/
3. **CompressJPEG** - https://compressjpeg.com/
4. **Bulk Resize Photos** - https://bulkresizephotos.com/

### Paid Tools
1. **Adobe Photoshop**
2. **Affinity Photo**
3. **Sketch**

---

## 📤 How to Upload Images

### Via Admin Panel
1. Go to `/admin`
2. Navigate to the section (Hero, Story, Menu Items)
3. Click "Browse Image" button
4. Select optimized image from your computer
5. Image will be converted to base64 and saved

### Best Practices
1. Always optimize before uploading
2. Use descriptive filenames (e.g., `verde-hut-interior.jpg`)
3. Use WebP format when possible
4. Maintain aspect ratios
5. Keep file sizes small

---

## 🔄 Image CDN Integration (Future)

### Cloudinary Setup
```javascript
const cloudinaryUrl = `https://res.cloudinary.com/verdehut/image/upload/w_${width},h_${height},q_${quality}/${publicId}`;
```

### Imgix Setup
```javascript
const imgixUrl = `https://verdehut.imgix.net/${imagePath}?w=${width}&h=${height}&q=${quality}`;
```

---

## 📊 Lazy Loading

All images use lazy loading:
```html
<img data-src="image.jpg" alt="Description" class="lazy" />
```

Images load only when they enter viewport.

---

## ✅ Image Checklist

- [ ] All images optimized
- [ ] Correct dimensions
- [ ] Appropriate file format
- [ ] Descriptive alt text
- [ ] File sizes under limit
- [ ] Consistent style
- [ ] Mobile-responsive
- [ ] Fast loading

---

**Note:** Never upload images directly from camera/phone. Always optimize first!
