import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import rateLimit from 'express-rate-limit';
import fs from 'fs';
import sqlite3 from 'sqlite3';
import { promisify } from 'util';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const DB_PATH = process.env.DB_PATH || './data/database.sqlite';
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const SESSION_SECRET = process.env.SESSION_SECRET || 'verde-hut-secret-key-2024';
const NODE_ENV = process.env.NODE_ENV || 'development';

// Ensure data directory exists
const dataDir = path.dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
  console.log(`📁 Created data directory: ${dataDir}`);
}

// Ensure uploads directory exists
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads', { recursive: true });
  console.log('📁 Created uploads directory');
}

// Initialize SQLite Database
const db = new sqlite3.Database(DB_PATH);
const dbRun = promisify(db.run).bind(db);
const dbAll = promisify(db.all).bind(db);
const dbGet = promisify(db.get).bind(db);

// Initialize database tables
const initializeDatabase = async () => {
  try {
    await dbRun(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await dbRun(`
      CREATE TABLE IF NOT EXISTS website_data (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        section TEXT UNIQUE NOT NULL,
        data TEXT NOT NULL,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await dbRun(`
      CREATE TABLE IF NOT EXISTS items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        section TEXT NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        category TEXT,
        image_url TEXT,
        hover_image_url TEXT,
        is_highlighted INTEGER DEFAULT 0,
        badge TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await dbRun(`
      CREATE TABLE IF NOT EXISTS todays_menu (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        category TEXT,
        image_url TEXT,
        hover_image_url TEXT,
        badge TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await dbRun(`
      CREATE TABLE IF NOT EXISTS time_slots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        capacity INTEGER NOT NULL,
        booked INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await dbRun(`
      CREATE TABLE IF NOT EXISTS reservations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        slot_id INTEGER NOT NULL,
        guests INTEGER NOT NULL,
        status TEXT DEFAULT 'confirmed',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (slot_id) REFERENCES time_slots(id)
      )
    `);

    await dbRun(`
      CREATE TABLE IF NOT EXISTS stats (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        label TEXT NOT NULL,
        value TEXT NOT NULL,
        suffix TEXT DEFAULT ''
      )
    `);

    // Create default admin user if not exists
    const existingAdmin = await dbGet('SELECT * FROM admin_users WHERE username = ?', [ADMIN_USERNAME]);
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);
      await dbRun('INSERT INTO admin_users (username, password) VALUES (?, ?)', [ADMIN_USERNAME, hashedPassword]);
      console.log('✅ Default admin user created');
    }

    // Insert default stats if not exists
    const existingStats = await dbAll('SELECT * FROM stats');
    if (existingStats.length === 0) {
      await dbRun('INSERT INTO stats (label, value, suffix) VALUES (?, ?, ?)', ['Years in Portugal', '5', '+']);
      await dbRun('INSERT INTO stats (label, value, suffix) VALUES (?, ?, ?)', ['Menu Items', '50', '+']);
      await dbRun('INSERT INTO stats (label, value, suffix) VALUES (?, ?, ?)', ['Happy Customers', '20', 'K+']);
      console.log('✅ Default stats created');
    }

    // Insert default website data if not exists
    const existingData = await dbAll('SELECT section FROM website_data');
    if (existingData.length === 0) {
      const defaultData = {
        hero: {
          heading: 'TASTE THE',
          accentHeading: 'extraordinary',
          subHeading: 'DUBAI LOUNGE & CAFE',
          description: 'Experience the finest dining in the heart of Portugal',
          backgroundImageUrl: '',
          bgPositionX: 50,
          bgPositionY: 50,
          overlayOpacity: 0.5,
          ctaText: 'EXPLORE MENU',
          ctaLink: '#menu'
        },
        story: {
          heading: 'MORE THAN',
          accentHeading: 'A MEAL',
          subHeading: 'A Moment',
          description: 'Casa7 blends the warmth of Arabian hospitality with a modern dining sensibility. Whether you\'re here for a signature shisha session, hearty grills, or a quiet coffee — every moment is yours to savour.',
          imageUrl: ''
        },
        menu: {
          heading: 'SIGNATURE',
          accentHeading: 'Dishes',
          description: 'Carefully crafted plates celebrating the rich flavours of the region and beyond.'
        },
        beverages: {
          heading: 'ARTISAN',
          accentHeading: 'Drinks',
          description: 'From traditional Emirati brews to specialty cold craft beverages, every sip is prepared with care.'
        },
        desserts: {
          heading: 'HANDCRAFTED',
          accentHeading: 'Desserts',
          description: 'Arabic sweet endings and modern twists celebrating the finest flavors of the region.'
        },
        todaysMenu: {
          heading: 'TODAY\'S',
          accentHeading: 'Menu',
          description: 'Fresh selections prepared daily by our chefs'
        },
        footer: {
          address: 'Abuhail - Al-Zakhir - Business Centre\nGround floor - Abu Hail St - Dubai',
          phone: '+971 58 585 5922',
          hours: 'Mon — Sun: 9:00 AM — 5:00 AM',
          email: 'hello@verdehut.com',
          instagram: 'https://instagram.com/verdehut',
          facebook: 'https://facebook.com/verdehut'
        }
      };

      for (const [section, data] of Object.entries(defaultData)) {
        await dbRun('INSERT INTO website_data (section, data) VALUES (?, ?)', [section, JSON.stringify(data)]);
      }
      console.log('✅ Default website data created');
    }

    console.log('✅ Database initialized successfully');
  } catch (error) {
    console.error('❌ Database initialization error:', error);
  }
};

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.RATE_LIMIT_MAX ? parseInt(process.env.RATE_LIMIT_MAX) : 100
});
app.use('/api/', limiter);

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, SESSION_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// ==================== AUTH ROUTES ====================
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const user = await dbGet('SELECT * FROM admin_users WHERE username = ?', [username]);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, username: user.username }, SESSION_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, username: user.username } });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

app.post('/api/auth/register', authenticateToken, async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const existingUser = await dbGet('SELECT * FROM admin_users WHERE username = ?', [username]);
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await dbRun('INSERT INTO admin_users (username, password) VALUES (?, ?)', [username, hashedPassword]);
    
    res.json({ message: 'User created successfully', userId: result.lastID });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

app.post('/api/auth/change-password', authenticateToken, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user.id;

    const user = await dbGet('SELECT * FROM admin_users WHERE id = ?', [userId]);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const validPassword = await bcrypt.compare(currentPassword, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Current password is incorrect' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await dbRun('UPDATE admin_users SET password = ? WHERE id = ?', [hashedPassword, userId]);

    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ error: 'Failed to change password' });
  }
});

app.get('/api/auth/users', authenticateToken, async (req, res) => {
  try {
    const users = await dbAll('SELECT id, username, created_at FROM admin_users ORDER BY created_at DESC');
    res.json({ users });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Failed to get users' });
  }
});

// ==================== WEBSITE DATA ROUTES ====================
app.get('/api/website-data/:section', async (req, res) => {
  try {
    const { section } = req.params;
    const data = await dbGet('SELECT * FROM website_data WHERE section = ?', [section]);
    
    if (!data) {
      return res.status(404).json({ error: 'Section not found' });
    }

    res.json({ data: JSON.parse(data.data) });
  } catch (error) {
    console.error('Get website data error:', error);
    res.status(500).json({ error: 'Failed to get website data' });
  }
});

app.put('/api/website-data/:section', authenticateToken, async (req, res) => {
  try {
    const { section } = req.params;
    const { data } = req.body;

    const existingData = await dbGet('SELECT * FROM website_data WHERE section = ?', [section]);
    
    if (existingData) {
      await dbRun('UPDATE website_data SET data = ?, updated_at = CURRENT_TIMESTAMP WHERE section = ?', [JSON.stringify(data), section]);
    } else {
      await dbRun('INSERT INTO website_data (section, data) VALUES (?, ?)', [section, JSON.stringify(data)]);
    }

    res.json({ message: 'Website data updated successfully' });
  } catch (error) {
    console.error('Update website data error:', error);
    res.status(500).json({ error: 'Failed to update website data' });
  }
});

app.get('/api/website-data/all', async (req, res) => {
  try {
    const allData = await dbAll('SELECT * FROM website_data');
    const result = {};
    
    allData.forEach(row => {
      result[row.section] = JSON.parse(row.data);
    });

    res.json({ data: result });
  } catch (error) {
    console.error('Get all website data error:', error);
    res.status(500).json({ error: 'Failed to get all website data' });
  }
});

// ==================== MENU ITEMS ROUTES ====================
app.get('/api/items/:section', async (req, res) => {
  try {
    const { section } = req.params;
    const items = await dbAll('SELECT * FROM items WHERE section = ? ORDER BY created_at DESC', [section]);
    res.json({ items });
  } catch (error) {
    console.error('Get items error:', error);
    res.status(500).json({ error: 'Failed to get items' });
  }
});

app.post('/api/items', authenticateToken, async (req, res) => {
  try {
    const { section, name, description, category, image_url, hover_image_url, is_highlighted, badge } = req.body;

    const result = await dbRun(
      'INSERT INTO items (section, name, description, category, image_url, hover_image_url, is_highlighted, badge) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [section, name, description || '', category || '', image_url || '', hover_image_url || '', is_highlighted ? 1 : 0, badge || '']
    );

    res.json({ message: 'Item created successfully', itemId: result.lastID });
  } catch (error) {
    console.error('Create item error:', error);
    res.status(500).json({ error: 'Failed to create item' });
  }
});

app.put('/api/items/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, category, image_url, hover_image_url, is_highlighted, badge } = req.body;

    await dbRun(
      'UPDATE items SET name = ?, description = ?, category = ?, image_url = ?, hover_image_url = ?, is_highlighted = ?, badge = ? WHERE id = ?',
      [name, description || '', category || '', image_url || '', hover_image_url || '', is_highlighted ? 1 : 0, badge || '', id]
    );

    res.json({ message: 'Item updated successfully' });
  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({ error: 'Failed to update item' });
  }
});

app.delete('/api/items/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    await dbRun('DELETE FROM items WHERE id = ?', [id]);
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

// ==================== TODAY'S MENU ROUTES ====================
app.get('/api/todays-menu', async (req, res) => {
  try {
    const items = await dbAll('SELECT * FROM todays_menu ORDER BY created_at DESC');
    res.json({ items });
  } catch (error) {
    console.error('Get today's menu error:', error);
    res.status(500).json({ error: 'Failed to get today's menu' });
  }
});

app.post('/api/todays-menu', authenticateToken, async (req, res) => {
  try {
    const { name, description, category, image_url, hover_image_url, badge } = req.body;

    const result = await dbRun(
      'INSERT INTO todays_menu (name, description, category, image_url, hover_image_url, badge) VALUES (?, ?, ?, ?, ?, ?)',
      [name, description || '', category || '', image_url || '', hover_image_url || '', badge || '']
    );

    res.json({ message: 'Menu item created successfully', itemId: result.lastID });
  } catch (error) {
    console.error('Create today's menu item error:', error);
    res.status(500).json({ error: 'Failed to create menu item' });
  }
});

app.put('/api/todays-menu/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, category, image_url, hover_image_url, badge } = req.body;

    await dbRun(
      'UPDATE todays_menu SET name = ?, description = ?, category = ?, image_url = ?, hover_image_url = ?, badge = ? WHERE id = ?',
      [name, description || '', category || '', image_url || '', hover_image_url || '', badge || '', id]
    );

    res.json({ message: 'Menu item updated successfully' });
  } catch (error) {
    console.error('Update today's menu item error:', error);
    res.status(500).json({ error: 'Failed to update menu item' });
  }
});

app.delete('/api/todays-menu/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    await dbRun('DELETE FROM todays_menu WHERE id = ?', [id]);
    res.json({ message: 'Menu item deleted successfully' });
  } catch (error) {
    console.error('Delete today's menu item error:', error);
    res.status(500).json({ error: 'Failed to delete menu item' });
  }
});

// ==================== TIME SLOTS ROUTES ====================
app.get('/api/slots', async (req, res) => {
  try {
    const slots = await dbAll('SELECT * FROM time_slots ORDER BY date, time');
    res.json({ slots });
  } catch (error) {
    console.error('Get slots error:', error);
    res.status(500).json({ error: 'Failed to get slots' });
  }
});

app.post('/api/slots', authenticateToken, async (req, res) => {
  try {
    const { date, time, capacity } = req.body;

    const result = await dbRun(
      'INSERT INTO time_slots (date, time, capacity) VALUES (?, ?, ?)',
      [date, time, capacity]
    );

    res.json({ message: 'Slot created successfully', slotId: result.lastID });
  } catch (error) {
    console.error('Create slot error:', error);
    res.status(500).json({ error: 'Failed to create slot' });
  }
});

app.delete('/api/slots/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    await dbRun('DELETE FROM time_slots WHERE id = ?', [id]);
    res.json({ message: 'Slot deleted successfully' });
  } catch (error) {
    console.error('Delete slot error:', error);
    res.status(500).json({ error: 'Failed to delete slot' });
  }
});

// ==================== RESERVATIONS ROUTES ====================
app.get('/api/reservations', authenticateToken, async (req, res) => {
  try {
    const reservations = await dbAll(`
      SELECT r.*, t.date, t.time 
      FROM reservations r 
      JOIN time_slots t ON r.slot_id = t.id 
      ORDER BY r.created_at DESC
    `);
    res.json({ reservations });
  } catch (error) {
    console.error('Get reservations error:', error);
    res.status(500).json({ error: 'Failed to get reservations' });
  }
});

app.post('/api/reservations', async (req, res) => {
  try {
    const { name, email, phone, slotId, guests } = req.body;

    // Check slot availability
    const slot = await dbGet('SELECT * FROM time_slots WHERE id = ?', [slotId]);
    if (!slot) {
      return res.status(404).json({ error: 'Slot not found' });
    }

    if (slot.booked >= slot.capacity) {
      return res.status(400).json({ error: 'Slot is fully booked' });
    }

    const result = await dbRun(
      'INSERT INTO reservations (name, email, phone, slot_id, guests) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone, slotId, guests]
    );

    // Update slot booked count
    await dbRun('UPDATE time_slots SET booked = booked + 1 WHERE id = ?', [slotId]);

    res.json({ message: 'Reservation created successfully', reservationId: result.lastID });
  } catch (error) {
    console.error('Create reservation error:', error);
    res.status(500).json({ error: 'Failed to create reservation' });
  }
});

app.put('/api/reservations/:id/status', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await dbRun('UPDATE reservations SET status = ? WHERE id = ?', [status, id]);
    res.json({ message: 'Reservation status updated successfully' });
  } catch (error) {
    console.error('Update reservation status error:', error);
    res.status(500).json({ error: 'Failed to update reservation status' });
  }
});

app.delete('/api/reservations/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    const reservation = await dbGet('SELECT * FROM reservations WHERE id = ?', [id]);
    if (reservation) {
      await dbRun('UPDATE time_slots SET booked = booked - 1 WHERE id = ?', [reservation.slot_id]);
      await dbRun('DELETE FROM reservations WHERE id = ?', [id]);
    }

    res.json({ message: 'Reservation deleted successfully' });
  } catch (error) {
    console.error('Delete reservation error:', error);
    res.status(500).json({ error: 'Failed to delete reservation' });
  }
});

// ==================== STATS ROUTES ====================
app.get('/api/stats', async (req, res) => {
  try {
    const stats = await dbAll('SELECT * FROM stats');
    res.json({ stats });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to get stats' });
  }
});

app.post('/api/stats', authenticateToken, async (req, res) => {
  try {
    const { label, value, suffix } = req.body;

    const result = await dbRun(
      'INSERT INTO stats (label, value, suffix) VALUES (?, ?, ?)',
      [label, value, suffix || '']
    );

    res.json({ message: 'Stat created successfully', statId: result.lastID });
  } catch (error) {
    console.error('Create stat error:', error);
    res.status(500).json({ error: 'Failed to create stat' });
  }
});

app.put('/api/stats/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { label, value, suffix } = req.body;

    await dbRun(
      'UPDATE stats SET label = ?, value = ?, suffix = ? WHERE id = ?',
      [label, value, suffix || '', id]
    );

    res.json({ message: 'Stat updated successfully' });
  } catch (error) {
    console.error('Update stat error:', error);
    res.status(500).json({ error: 'Failed to update stat' });
  }
});

app.delete('/api/stats/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    await dbRun('DELETE FROM stats WHERE id = ?', [id]);
    res.json({ message: 'Stat deleted successfully' });
  } catch (error) {
    console.error('Delete stat error:', error);
    res.status(500).json({ error: 'Failed to delete stat' });
  }
});

// ==================== FILE UPLOAD ROUTE ====================
app.post('/api/upload', authenticateToken, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ message: 'File uploaded successfully', imageUrl });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to upload file' });
  }
});

// ==================== BACKUP & RESTORE ROUTES ====================
app.get('/api/backup', authenticateToken, async (req, res) => {
  try {
    const allData = {
      websiteData: await dbAll('SELECT * FROM website_data'),
      items: await dbAll('SELECT * FROM items'),
      todaysMenu: await dbAll('SELECT * FROM todays_menu'),
      timeSlots: await dbAll('SELECT * FROM time_slots'),
      reservations: await dbAll('SELECT * FROM reservations'),
      stats: await dbAll('SELECT * FROM stats'),
      backupDate: new Date().toISOString()
    };

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="verdehut-backup-${Date.now()}.json"`);
    res.json(allData);
  } catch (error) {
    console.error('Backup error:', error);
    res.status(500).json({ error: 'Failed to create backup' });
  }
});

app.post('/api/restore', authenticateToken, upload.single('backup'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No backup file uploaded' });
    }

    const backupData = JSON.parse(fs.readFileSync(req.file.path, 'utf8'));

    // Restore data
    for (const row of backupData.websiteData) {
      await dbRun('INSERT OR REPLACE INTO website_data (id, section, data, updated_at) VALUES (?, ?, ?, ?)', 
        [row.id, row.section, row.data, row.updated_at]);
    }

    for (const row of backupData.items) {
      await dbRun('INSERT OR REPLACE INTO items (id, section, name, description, category, image_url, hover_image_url, is_highlighted, badge, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [row.id, row.section, row.name, row.description, row.category, row.image_url, row.hover_image_url, row.is_highlighted, row.badge, row.created_at]);
    }

    for (const row of backupData.todaysMenu) {
      await dbRun('INSERT OR REPLACE INTO todays_menu (id, name, description, category, image_url, hover_image_url, badge, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [row.id, row.name, row.description, row.category, row.image_url, row.hover_image_url, row.badge, row.created_at]);
    }

    for (const row of backupData.timeSlots) {
      await dbRun('INSERT OR REPLACE INTO time_slots (id, date, time, capacity, booked, created_at) VALUES (?, ?, ?, ?, ?, ?)',
        [row.id, row.date, row.time, row.capacity, row.booked, row.created_at]);
    }

    for (const row of backupData.reservations) {
      await dbRun('INSERT OR REPLACE INTO reservations (id, name, email, phone, slot_id, guests, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [row.id, row.name, row.email, row.phone, row.slot_id, row.guests, row.status, row.created_at]);
    }

    for (const row of backupData.stats) {
      await dbRun('INSERT OR REPLACE INTO stats (id, label, value, suffix) VALUES (?, ?, ?, ?)',
        [row.id, row.label, row.value, row.suffix]);
    }

    // Delete uploaded backup file
    fs.unlinkSync(req.file.path);

    res.json({ message: 'Backup restored successfully' });
  } catch (error) {
    console.error('Restore error:', error);
    res.status(500).json({ error: 'Failed to restore backup' });
  }
});

// ==================== HEALTH CHECK ====================
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
const startServer = async () => {
  await initializeDatabase();
  
  app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════╗
║   🚀 Verde Hut Backend Server Started!        ║
║   📍 Port: ${PORT}                              ║
║   💾 Database: ${DB_PATH}                       ║
║   🌍 Environment: ${NODE_ENV}                     ║
╚════════════════════════════════════════════════╝
    `);
  });
};

startServer();
