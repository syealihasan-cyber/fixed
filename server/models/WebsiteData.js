import mongoose from 'mongoose';

// Hero Section Schema
const heroSectionSchema = new mongoose.Schema({
  heading: { type: String, default: 'TASTE THE' },
  accentHeading: { type: String, default: 'extraordinary' },
  subHeading: { type: String, default: 'DUBAI LOUNGE & CAFE' },
  description: { type: String, default: 'Experience the finest dining in the heart of Portugal' },
  ctaText: { type: String, default: 'EXPLORE MENU' },
  ctaLink: { type: String, default: '#menu' },
  backgroundImage: { type: String, default: '' },
  bgPositionX: { type: Number, default: 50 },
  bgPositionY: { type: Number, default: 50 },
  overlayOpacity: { type: Number, default: 0.4 },
  updatedAt: { type: Date, default: Date.now }
});

// Story Section Schema
const storySectionSchema = new mongoose.Schema({
  heading: { type: String, default: 'MORE THAN' },
  accentHeading: { type: String, default: 'A Moment' },
  subHeading: { type: String, default: 'THE VERDE HUT EXPERIENCE' },
  description: { type: String, default: 'Verde Hut blends the warmth of Portuguese hospitality with a modern dining sensibility. Whether you\'re here for a signature session, hearty grills, or a quiet coffee — every moment is yours to savour.' },
  image: { type: String, default: '' },
  stats: [{
    value: { type: String, default: '5+' },
    label: { type: String, default: 'YEARS IN PORTUGAL' }
  }],
  updatedAt: { type: Date, default: Date.now }
});

// Menu Item Schema
const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  category: { type: String, default: 'CLASSIC' },
  hoverImage: { type: String, default: '' },
  isHighlight: { type: Boolean, default: false },
  order: { type: Number, default: 0 }
});

// Menu Section Schema
const menuSectionSchema = new mongoose.Schema({
  heading: { type: String, default: 'SIGNATURE' },
  accentHeading: { type: String, default: 'Dishes' },
  description: { type: String, default: 'Carefully crafted plates celebrating the rich flavours of the region and beyond.' },
  items: [menuItemSchema],
  updatedAt: { type: Date, default: Date.now }
});

// Today's Menu Section Schema
const todaysMenuSectionSchema = new mongoose.Schema({
  heading: { type: String, default: "TODAY'S" },
  accentHeading: { type: String, default: 'Specials' },
  description: { type: String, default: 'Freshly prepared dishes available only today.' },
  items: [menuItemSchema],
  updatedAt: { type: Date, default: Date.now }
});

// Beverage Item Schema (extends menuItemSchema)
const beverageItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  category: { type: String, default: 'CLASSIC' },
  hoverImage: { type: String, default: '' },
  isHighlight: { type: Boolean, default: false },
  order: { type: Number, default: 0 }
});

// Beverages Section Schema
const beveragesSectionSchema = new mongoose.Schema({
  heading: { type: String, default: 'ARTISAN' },
  accentHeading: { type: String, default: 'Drinks' },
  subHeading: { type: String, default: 'BEVERAGES' },
  description: { type: String, default: 'From traditional Portuguese brews to specialty cold craft beverages, every sip is prepared with care.' },
  items: [beverageItemSchema],
  updatedAt: { type: Date, default: Date.now }
});

// Desserts Section Schema
const dessertsSectionSchema = new mongoose.Schema({
  heading: { type: String, default: 'HANDCRAFTED' },
  accentHeading: { type: String, default: 'Desserts' },
  subHeading: { type: String, default: 'SWEET ENDINGS' },
  description: { type: String, default: 'Portuguese sweet endings and modern twists celebrating the finest flavors of the region.' },
  items: [menuItemSchema],
  updatedAt: { type: Date, default: Date.now }
});

// Time Slot Schema
const timeSlotSchema = new mongoose.Schema({
  date: { type: String, required: true },
  time: { type: String, required: true },
  capacity: { type: Number, default: 10 },
  booked: { type: Number, default: 0 },
  isAvailable: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

// Reservation Schema
const reservationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  slotId: { type: mongoose.Schema.Types.ObjectId, ref: 'TimeSlot', required: true },
  guests: { type: Number, default: 2 },
  status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

// Footer Schema
const footerSchema = new mongoose.Schema({
  heading: { type: String, default: 'WHERE SHOULD' },
  accentHeading: { type: String, default: 'We Wander?' },
  address: { type: String, default: 'Rua da Liberdade 123, Lisbon, Portugal' },
  phone: { type: String, default: '+351 21 123 4567' },
  email: { type: String, default: 'hello@verdehut.com' },
  hours: { type: String, default: 'Mon — Sun: 9:00 AM — 11:00 PM' },
  social: {
    instagram: { type: String, default: 'https://instagram.com/verdehut' },
    facebook: { type: String, default: 'https://facebook.com/verdehut' }
  },
  updatedAt: { type: Date, default: Date.now }
});

// Stats Schema
const statsSchema = new mongoose.Schema({
  items: [{
    value: { type: String, default: '5+' },
    label: { type: String, default: 'YEARS IN PORTUGAL' }
  }],
  updatedAt: { type: Date, default: Date.now }
});

// Admin User Schema
const adminUserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'superadmin'], default: 'admin' },
  createdAt: { type: Date, default: Date.now }
});

// Main Website Data Schema
const websiteDataSchema = new mongoose.Schema({
  hero: heroSectionSchema,
  story: storySectionSchema,
  menu: menuSectionSchema,
  todaysMenu: todaysMenuSectionSchema,
  beverages: beveragesSectionSchema,
  desserts: dessertsSectionSchema,
  footer: footerSchema,
  stats: statsSchema,
  updatedAt: { type: Date, default: Date.now }
});

// Create models
export const WebsiteData = mongoose.models.WebsiteData || mongoose.model('WebsiteData', websiteDataSchema);
export const TimeSlot = mongoose.models.TimeSlot || mongoose.model('TimeSlot', timeSlotSchema);
export const Reservation = mongoose.models.Reservation || mongoose.model('Reservation', reservationSchema);
export const AdminUser = mongoose.models.AdminUser || mongoose.model('AdminUser', adminUserSchema);
