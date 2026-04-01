import { v4 as uuidv4 } from "uuid";

export interface AdminUser {
  id: string;
  username: string;
  password: string;
  displayName: string;
  createdAt: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: string;
  imageUrl: string;
}

export interface MenuSection {
  id: string;
  type: "beverages" | "desserts" | "todays-menu";
  heading: string;
  accentHeading: string;
  description: string;
  items: MenuItem[];
}

export interface Stat {
  id: string;
  label: string;
  value: string;
  description: string;
}

export interface TimeSlot {
  id: string;
  date: string;
  time: string;
  capacity: number;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  slotId: string;
  guests: number;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}

export interface BackupRecord {
  id: string;
  fileName: string;
  data: DatabaseState;
  createdAt: string;
}

export interface HeroSection {
  heading: string;
  subheading: string;
  description: string;
  ctaText: string;
  imageUrl: string;
  bgPositionX?: number;
  bgPositionY?: number;
}

export interface StorySection {
  heading: string;
  description: string;
  imageUrl: string;
}

export interface FooterSection {
  address: string;
  phone: string;
  email: string;
  hours: string;
  instagram: string;
  facebook: string;
  country: string;
}

export interface DatabaseState {
  users: AdminUser[];
  sessionUser: AdminUser | null;
  hero: HeroSection;
  story: StorySection;
  menuSections: MenuSection[];
  stats: Stat[];
  footer: FooterSection;
  timeSlots: TimeSlot[];
  reservations: Reservation[];
  backups: BackupRecord[];
}

function createDefaultState(): DatabaseState {
  return {
    users: [
      {
        id: uuidv4(),
        username: "admin",
        password: "admin123",
        displayName: "Administrator",
        createdAt: new Date().toISOString(),
      },
    ],
    sessionUser: null,
    hero: {
      heading: "TASTE THE extraordinary",
      subheading: "PORTUGAL LOUNGE & CAFE",
      description: "Experience the finest dining in the heart of Portugal",
      ctaText: "Explore Menu",
      imageUrl: "",
    },
    story: {
      heading: "More Than A Meal, A Moment",
      description: "Verde Hut blends the warmth of Portuguese hospitality with a modern dining sensibility. Whether you're here for hearty grills, specialty beverages, or a quiet coffee — every moment is yours to savour.",
      imageUrl: "",
    },
    menuSections: [
      {
        id: uuidv4(),
        type: "todays-menu",
        heading: "TODAY'S",
        accentHeading: "Menu",
        description: "Freshly prepared dishes available today, featuring the finest seasonal ingredients.",
        items: [
          {
            id: uuidv4(),
            name: "Grilled Salmon",
            description: "Fresh Atlantic salmon with herbs and lemon butter",
            category: "Signature",
            imageUrl: "https://images.unsplash.com/photo-1467003909585-2f8a7270028d?w=400&h=300&fit=crop",
          },
          {
            id: uuidv4(),
            name: "Beef Steak",
            description: "Premium cut steak with roasted vegetables",
            category: "Popular",
            imageUrl: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop",
          },
          {
            id: uuidv4(),
            name: "Chicken Risotto",
            description: "Creamy Italian risotto with tender chicken",
            category: "Classic",
            imageUrl: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop",
          },
        ],
      },
      {
        id: uuidv4(),
        type: "beverages",
        heading: "ARTISAN",
        accentHeading: "Drinks",
        description: "From traditional Portuguese brews to specialty cold craft beverages, every sip is prepared with care.",
        items: [
          {
            id: uuidv4(),
            name: "Portuguese Coffee",
            description: "Traditional espresso from local roasters",
            category: "Classic",
            imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop",
          },
          {
            id: uuidv4(),
            name: "Fresh Orange Juice",
            description: "Freshly squeezed Portuguese oranges",
            category: "Fresh",
            imageUrl: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&h=300&fit=crop",
          },
          {
            id: uuidv4(),
            name: "Green Smoothie",
            description: "Healthy blend of spinach, apple and mint",
            category: "Healthy",
            imageUrl: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop",
          },
        ],
      },
      {
        id: uuidv4(),
        type: "desserts",
        heading: "HANDCRAFTED",
        accentHeading: "Desserts",
        description: "Portuguese sweet endings and modern twists celebrating the finest flavors of the region.",
        items: [
          {
            id: uuidv4(),
            name: "Pastel de Nata",
            description: "Traditional Portuguese custard tart",
            category: "Signature",
            imageUrl: "https://images.unsplash.com/photo-1599307767316-77f6b4d4c624?w=400&h=300&fit=crop",
          },
          {
            id: uuidv4(),
            name: "Chocolate Mousse",
            description: "Rich dark chocolate mousse with berries",
            category: "Popular",
            imageUrl: "https://images.unsplash.com/photo-1579306194872-64d3b7bac4c2?w=400&h=300&fit=crop",
          },
          {
            id: uuidv4(),
            name: "Tiramisu",
            description: "Classic Italian dessert with espresso",
            category: "Classic",
            imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
          },
        ],
      },
    ],
    stats: [
      {
        id: uuidv4(),
        label: "Years",
        value: "5+",
        description: "Years in Portugal",
      },
      {
        id: uuidv4(),
        label: "Menu Items",
        value: "50+",
        description: "Menu Items",
      },
      {
        id: uuidv4(),
        label: "Flavours",
        value: "20+",
        description: "Specialty Flavours",
      },
    ],
    footer: {
      address: "Rua da Prata 88, 1100-420 Lisboa, Portugal",
      phone: "+351 21 123 4567",
      email: "hello@verdehut.pt",
      hours: "Mon — Sun: 9:00 AM — 12:00 AM",
      instagram: "https://instagram.com/verdehut",
      facebook: "https://facebook.com/verdehut",
      country: "Portugal",
    },
    timeSlots: [],
    reservations: [],
    backups: [],
  };
}

const STORAGE_KEY = "verdehut-editor-db-v1";

function loadState(): DatabaseState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error("Failed to load state from localStorage:", error);
  }
  return createDefaultState();
}

function saveState(state: DatabaseState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Failed to save state to localStorage:", error);
  }
}

function getSessionUser(state: DatabaseState): AdminUser | null {
  return state.sessionUser;
}

function login(state: DatabaseState, username: string, password: string): AdminUser | null {
  const user = state.users.find(u => u.username === username && u.password === password);
  if (user) {
    state.sessionUser = user;
    saveState(state);
    return user;
  }
  return null;
}

function logout(state: DatabaseState): void {
  state.sessionUser = null;
  saveState(state);
}

function createUser(state: DatabaseState, username: string, password: string, displayName: string): AdminUser | null {
  if (state.users.some(u => u.username === username)) {
    return null;
  }
  const user: AdminUser = {
    id: uuidv4(),
    username,
    password,
    displayName,
    createdAt: new Date().toISOString(),
  };
  state.users.push(user);
  saveState(state);
  return user;
}

function changePassword(state: DatabaseState, username: string, currentPassword: string, newPassword: string): boolean {
  const user = state.users.find(u => u.username === username);
  if (!user || user.password !== currentPassword) {
    return false;
  }
  user.password = newPassword;
  saveState(state);
  return true;
}

function createBackup(state: DatabaseState): BackupRecord {
  const backup: BackupRecord = {
    id: uuidv4(),
    fileName: `verdehut-backup-${new Date().toISOString().slice(0, 19).replace(/:/g, "-")}.json`,
    data: JSON.parse(JSON.stringify(state)),
    createdAt: new Date().toISOString(),
  };
  state.backups.push(backup);
  saveState(state);
  return backup;
}

function downloadBackup(backup: BackupRecord): void {
  const blob = new Blob([JSON.stringify(backup.data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = backup.fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function uploadBackup(state: DatabaseState, jsonData: any): { state: DatabaseState; error?: string } {
  try {
    const backup: BackupRecord = {
      id: uuidv4(),
      fileName: `uploaded-backup-${new Date().toISOString().slice(0, 19).replace(/:/g, "-")}.json`,
      data: jsonData,
      createdAt: new Date().toISOString(),
    };
    state.backups.push(backup);
    saveState(state);
    return { state };
  } catch (error) {
    return { state, error: "Invalid backup file" };
  }
}

function restoreBackup(state: DatabaseState, backupId: string): boolean {
  const backup = state.backups.find(b => b.id === backupId);
  if (!backup) {
    return false;
  }
  // Restore all data except users and session
  state.hero = backup.data.hero;
  state.story = backup.data.story;
  state.menuSections = backup.data.menuSections;
  state.stats = backup.data.stats;
  state.footer = backup.data.footer;
  state.timeSlots = backup.data.timeSlots;
  state.reservations = backup.data.reservations;
  saveState(state);
  return true;
}

function addTimeSlot(state: DatabaseState, date: string, time: string, capacity: number): TimeSlot {
  const slot: TimeSlot = {
    id: uuidv4(),
    date,
    time,
    capacity,
  };
  state.timeSlots.push(slot);
  saveState(state);
  return slot;
}

function removeTimeSlot(state: DatabaseState, slotId: string): void {
  state.timeSlots = state.timeSlots.filter(s => s.id !== slotId);
  saveState(state);
}

function createReservation(state: DatabaseState, formData: { name: string; email: string; phone: string; slotId: string; guests: number }): Reservation | null {
  const slot = state.timeSlots.find(s => s.id === formData.slotId);
  if (!slot) {
    return null;
  }
  
  const reservations = state.reservations.filter(r => r.slotId === formData.slotId && r.status !== "cancelled");
  if (reservations.length >= slot.capacity) {
    return null;
  }
  
  const reservation: Reservation = {
    id: uuidv4(),
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    slotId: formData.slotId,
    guests: formData.guests,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  state.reservations.push(reservation);
  saveState(state);
  return reservation;
}

function cancelReservation(state: DatabaseState, reservationId: string): void {
  const reservation = state.reservations.find(r => r.id === reservationId);
  if (reservation) {
    reservation.status = "cancelled";
    saveState(state);
  }
}

function updateReservationStatus(state: DatabaseState, reservationId: string, status: "pending" | "confirmed" | "cancelled"): void {
  const reservation = state.reservations.find(r => r.id === reservationId);
  if (reservation) {
    reservation.status = status;
    saveState(state);
  }
}

function updateHero(state: DatabaseState, updates: Partial<HeroSection>): void {
  state.hero = { ...state.hero, ...updates };
  saveState(state);
}

function updateStory(state: DatabaseState, updates: Partial<StorySection>): void {
  state.story = { ...state.story, ...updates };
  saveState(state);
}

function updateFooter(state: DatabaseState, updates: Partial<FooterSection>): void {
  state.footer = { ...state.footer, ...updates };
  saveState(state);
}

function addStat(state: DatabaseState, label: string, value: string, description: string): Stat {
  const stat: Stat = {
    id: uuidv4(),
    label,
    value,
    description,
  };
  state.stats.push(stat);
  saveState(state);
  return stat;
}

function updateStat(state: DatabaseState, statId: string, updates: Partial<Stat>): void {
  const stat = state.stats.find(s => s.id === statId);
  if (stat) {
    Object.assign(stat, updates);
    saveState(state);
  }
}

function removeStat(state: DatabaseState, statId: string): void {
  state.stats = state.stats.filter(s => s.id !== statId);
  saveState(state);
}

function addMenuItem(state: DatabaseState, sectionId: string, name: string, description: string, category: string): MenuItem | null {
  const section = state.menuSections.find(s => s.id === sectionId);
  if (!section) {
    return null;
  }
  
  const item: MenuItem = {
    id: uuidv4(),
    name,
    description,
    category,
    imageUrl: "",
  };
  section.items.push(item);
  saveState(state);
  return item;
}

function updateMenuItem(state: DatabaseState, itemId: string, updates: Partial<MenuItem>): void {
  for (const section of state.menuSections) {
    const item = section.items.find(i => i.id === itemId);
    if (item) {
      Object.assign(item, updates);
      saveState(state);
      return;
    }
  }
}

function removeMenuItem(state: DatabaseState, itemId: string): void {
  for (const section of state.menuSections) {
    section.items = section.items.filter(i => i.id !== itemId);
  }
  saveState(state);
}

function addMenuSection(state: DatabaseState, type: "beverages" | "desserts", heading: string, description: string): MenuSection {
  const section: MenuSection = {
    id: uuidv4(),
    type,
    heading,
    accentHeading: heading,
    description,
    items: [],
  };
  state.menuSections.push(section);
  saveState(state);
  return section;
}

function updateMenuSection(state: DatabaseState, sectionId: string, updates: Partial<MenuSection>): void {
  const section = state.menuSections.find(s => s.id === sectionId);
  if (section) {
    Object.assign(section, updates);
    saveState(state);
  }
}

function removeMenuSection(state: DatabaseState, sectionId: string): void {
  state.menuSections = state.menuSections.filter(s => s.id !== sectionId);
  saveState(state);
}

export const db = {
  loadState,
  saveState,
  createDefaultState,
  getSessionUser,
  login,
  logout,
  createUser,
  changePassword,
  createBackup,
  downloadBackup,
  uploadBackup,
  restoreBackup,
  addTimeSlot,
  removeTimeSlot,
  createReservation,
  cancelReservation,
  updateReservationStatus,
  updateHero,
  updateStory,
  updateFooter,
  addStat,
  updateStat,
  removeStat,
  addMenuItem,
  updateMenuItem,
  removeMenuItem,
  addMenuSection,
  updateMenuSection,
  removeMenuSection,
};
