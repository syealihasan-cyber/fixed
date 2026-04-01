import { useEffect, useState } from "react";
import { authAPI, websiteDataAPI, itemsAPI, slotsAPI, backupAPI, uploadAPI } from "./lib/api";
import { cn } from "./utils/cn";
import { updateMetaTags, initLazyLoading, trackPageView } from "./utils/seo";

interface MenuItem { id?: number; section: string; name: string; description: string; category: string; image_url: string; hover_image_url: string; badge: string; }
interface TimeSlot { id?: number; date: string; time: string; capacity: number; booked: number; }
interface WebsiteData { hero: any; menu: any; beverages: any; desserts: any; footer: any; }

function App() {
  const [route, setRoute] = useState<"site" | "admin">(() => window.location.pathname.startsWith("/admin") ? "admin" : "site");
  const [activeHover, setActiveHover] = useState<MenuItem | null>(null);
  const [notice, setNotice] = useState<{ text: string; tone: "success" | "error" | "info" } | null>(null);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [adminPanelTab, setAdminPanelTab] = useState<"backup" | "hero">("backup");
  const [reservationForm, setReservationForm] = useState({ name: "", email: "", phone: "", slotId: "", guests: 2 });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [websiteData, setWebsiteData] = useState<WebsiteData | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    updateMetaTags();
    initLazyLoading();
    trackPageView();
    const handleRouteChange = () => setRoute(window.location.pathname.startsWith("/admin") ? "admin" : "site");
    window.addEventListener("popstate", handleRouteChange);
    return () => window.removeEventListener("popstate", handleRouteChange);
  }, []);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const webData = await websiteDataAPI.getAll();
        setWebsiteData(webData.data);
        const [menuRes, beveragesRes, dessertsRes] = await Promise.all([itemsAPI.getItems("menu"), itemsAPI.getItems("beverages"), itemsAPI.getItems("desserts")]);
        setMenuItems([...menuRes.items, ...beveragesRes.items, ...dessertsRes.items]);
        const slotsRes = await slotsAPI.getSlots();
        setSlots(slotsRes.slots);
      } catch (error) { console.error("Failed to load data:", error); }
      finally { setIsLoading(false); }
    };
    loadData();
  }, []);

  const showNotice = (text: string, tone: "success" | "error" | "info") => { setNotice({ text, tone }); setTimeout(() => setNotice(null), 3000); };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try { await authAPI.login(loginForm.username, loginForm.password); setIsLoggedIn(true); showNotice("Login successful!", "success"); setLoginForm({ username: "", password: "" }); }
    catch (error: any) { showNotice(error.message || "Login failed", "error"); }
  };

  const handleLogout = () => { authAPI.logout(); setIsLoggedIn(false); showNotice("Logged out", "info"); };

  const handleUpdateHero = async (field: string, value: any) => {
    if (!websiteData) return;
    try {
      setIsSaving(true);
      const updated = { ...websiteData, hero: { ...websiteData.hero, [field]: value } };
      await websiteDataAPI.updateSection("hero", updated.hero);
      setWebsiteData(updated);
      showNotice("Updated!", "success");
    } catch (error: any) { showNotice(error.message || "Failed", "error"); }
    finally { setIsSaving(false); }
  };

  const handleCreateBackup = async () => { try { await backupAPI.createBackup(); showNotice("Backup created!", "success"); } catch (error: any) { showNotice(error.message || "Failed", "error"); } };

  const handleRestoreBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try { setIsSaving(true); await backupAPI.restoreBackup(file); showNotice("Restored!", "success"); const webData = await websiteDataAPI.getAll(); setWebsiteData(webData.data); }
    catch (error: any) { showNotice(error.message || "Failed", "error"); }
    finally { setIsSaving(false); }
  };

  const handleImageUpload = async (file: File, onUpdate: (url: string) => void) => {
    try { setIsSaving(true); const result = await uploadAPI.uploadImage(file); onUpdate(result.imageUrl); showNotice("Uploaded!", "success"); }
    catch (error: any) { showNotice(error.message || "Failed", "error"); }
    finally { setIsSaving(false); }
  };

  const handleCreateReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    try { setIsSaving(true); await slotsAPI.createSlot({ date: new Date().toISOString().split("T")[0], time: "19:00", capacity: 4 }); showNotice("Reserved!", "success"); }
    catch (error: any) { showNotice(error.message || "Failed", "error"); }
    finally { setIsSaving(false); }
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center bg-white"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div></div>;

  if (route === "admin") {
    return (
      <div className="min-h-screen bg-stone-50">
        {notice && <div className={cn("fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg text-white", notice.tone === "success" ? "bg-green-600" : notice.tone === "error" ? "bg-red-600" : "bg-blue-600")}>{notice.text}</div>}
        <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Verde Hut Admin</h1>
          <div className="flex items-center gap-4">
            {isLoggedIn && <button onClick={handleLogout} className="px-4 py-2 bg-stone-800 hover:bg-stone-700 rounded-lg">Logout</button>}
            <button onClick={() => window.location.href = "/"} className="px-4 py-2 bg-amber-600 hover:bg-amber-700 rounded-lg">View Site</button>
          </div>
        </div>
        <div className="flex">
          <div className="w-64 bg-white border-r border-stone-200 min-h-screen p-4">
            {!isLoggedIn ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <input type="text" placeholder="Username" value={loginForm.username} onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })} className="w-full px-4 py-2 border border-stone-300 rounded-lg" />
                <input type="password" placeholder="Password" value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} className="w-full px-4 py-2 border border-stone-300 rounded-lg" />
                <button type="submit" className="w-full px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg">Login</button>
              </form>
            ) : (
              <nav className="space-y-2">
                <button onClick={() => setAdminPanelTab("backup")} className={cn("w-full text-left px-4 py-2 rounded-lg", adminPanelTab === "backup" ? "bg-amber-100" : "hover:bg-stone-100")}>💾 Backup</button>
                <button onClick={() => setAdminPanelTab("hero")} className={cn("w-full text-left px-4 py-2 rounded-lg", adminPanelTab === "hero" ? "bg-amber-100" : "hover:bg-stone-100")}>🎨 Hero</button>
              </nav>
            )}
          </div>
          <div className="flex-1 p-8">
            {!isLoggedIn ? (
              <div className="max-w-md mx-auto text-center">
                <h2 className="text-3xl font-bold mb-4">Admin Login</h2>
                <div className="bg-white p-6 rounded-lg shadow-md border border-stone-200">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <input type="text" placeholder="Username" value={loginForm.username} onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
                    <input type="password" placeholder="Password" value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
                    <button type="submit" disabled={isSaving} className="w-full px-4 py-2 bg-amber-600 text-white rounded-lg disabled:opacity-50">{isSaving ? "..." : "Login"}</button>
                  </form>
                  <p className="mt-4 text-sm text-stone-500">Default: admin / admin123</p>
                </div>
              </div>
            ) : adminPanelTab === "backup" ? (
              <div>
                <h2 className="text-2xl font-bold mb-6">Backup & Restore</h2>
                <div className="bg-white p-6 rounded-lg shadow-md space-y-6">
                  <button onClick={handleCreateBackup} disabled={isSaving} className="px-6 py-3 bg-green-600 text-white rounded-lg disabled:opacity-50">{isSaving ? "..." : "Create Backup"}</button>
                  <div><label className="block text-sm font-medium mb-2">Restore Backup:</label><input type="file" accept=".json" onChange={handleRestoreBackup} disabled={isSaving} className="block w-full text-sm" /></div>
                </div>
              </div>
            ) : websiteData ? (
              <div>
                <h2 className="text-2xl font-bold mb-6">Hero Section</h2>
                <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
                  <div><label className="block text-sm font-medium mb-2">Heading</label><input type="text" value={websiteData.hero.heading} onChange={(e) => handleUpdateHero("heading", e.target.value)} className="w-full px-4 py-2 border rounded-lg" /></div>
                  <div><label className="block text-sm font-medium mb-2">Accent Heading</label><input type="text" value={websiteData.hero.accentHeading} onChange={(e) => handleUpdateHero("accentHeading", e.target.value)} className="w-full px-4 py-2 border rounded-lg" /></div>
                  <div><label className="block text-sm font-medium mb-2">Background Image URL</label><input type="text" value={websiteData.hero.backgroundImageUrl} onChange={(e) => handleUpdateHero("backgroundImageUrl", e.target.value)} className="w-full px-4 py-2 border rounded-lg" /></div>
                  <div><label className="block text-sm font-medium mb-2">Upload Image</label><input type="file" accept="image/*" onChange={(e) => { const file = e.target.files?.[0]; if (file) handleImageUpload(file, (url) => handleUpdateHero("backgroundImageUrl", url)); }} className="block w-full text-sm" /></div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {notice && <div className={cn("fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg text-white", notice.tone === "success" ? "bg-green-600" : notice.tone === "error" ? "bg-red-600" : "bg-blue-600")}>{notice.text}</div>}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-stone-200 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-stone-900">Verde Hut</h1>
          <div className="flex items-center gap-6">
            <a href="#menu" className="text-stone-600 hover:text-amber-600 uppercase tracking-wide text-sm font-medium">Menu</a>
            <a href="#book" className="text-stone-600 hover:text-amber-600 uppercase tracking-wide text-sm font-medium">Book</a>
            <a href="#contact" className="text-stone-600 hover:text-amber-600 uppercase tracking-wide text-sm font-medium">Contact</a>
          </div>
        </div>
      </nav>
      {websiteData && (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${websiteData.hero.backgroundImageUrl || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920'})` }}><div className="absolute inset-0 bg-black" style={{ opacity: websiteData.hero.overlayOpacity || 0.5 }} /></div>
          <div className="relative z-10 text-center text-white px-6">
            <p className="text-sm uppercase tracking-widest mb-4">{websiteData.hero.subHeading}</p>
            <h1 className="text-6xl md:text-8xl font-bold mb-2">{websiteData.hero.heading}</h1>
            <h2 className="text-5xl md:text-7xl font-serif italic text-amber-200 mb-8">{websiteData.hero.accentHeading}</h2>
            <p className="text-lg max-w-2xl mx-auto mb-8 opacity-90">{websiteData.hero.description}</p>
            <a href="#menu" className="inline-block px-8 py-4 bg-white text-stone-900 rounded-full font-semibold hover:bg-amber-100">{websiteData.hero.ctaText || "EXPLORE MENU"}</a>
          </div>
        </section>
      )}
      <section id="menu" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-stone-900 mb-4">{websiteData?.menu.heading} <span className="font-serif italic text-amber-600">{websiteData?.menu.accentHeading}</span></h2>
            <p className="text-stone-600">{websiteData?.menu.description}</p>
          </div>
          <div className="space-y-8">
            {menuItems.map((item, index) => (
              <div key={item.id || index} className="flex items-center gap-8 py-6 border-b border-stone-200 hover:bg-stone-50 cursor-pointer" onMouseEnter={() => setActiveHover(item)} onMouseLeave={() => setActiveHover(null)}>
                <span className="text-sm text-stone-400 w-8">{String(index + 1).padStart(2, "0")}</span>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-stone-900 mb-2">{item.name}</h3>
                  <p className="text-stone-600">{item.description}</p>
                </div>
                {item.badge && <span className="px-4 py-1 bg-amber-100 text-amber-900 text-xs font-semibold uppercase rounded-full">{item.badge}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>
      {activeHover && activeHover.hover_image_url && (
        <div className="fixed pointer-events-none z-50 rounded-lg overflow-hidden shadow-2xl border-2 border-amber-600" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: '400px', height: '300px' }}>
          <img src={activeHover.hover_image_url} alt={activeHover.name} className="w-full h-full object-cover" />
          <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white px-4 py-2"><p className="font-semibold">{activeHover.name}</p></div>
        </div>
      )}
      <section id="book" className="py-20 px-6 bg-stone-50">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-stone-900 text-center mb-8">Book a Table</h2>
          <form onSubmit={handleCreateReservation} className="bg-white p-8 rounded-lg shadow-md space-y-4">
            <input type="text" placeholder="Name" value={reservationForm.name} onChange={(e) => setReservationForm({ ...reservationForm, name: e.target.value })} className="w-full px-4 py-3 border rounded-lg" required />
            <input type="email" placeholder="Email" value={reservationForm.email} onChange={(e) => setReservationForm({ ...reservationForm, email: e.target.value })} className="w-full px-4 py-3 border rounded-lg" required />
            <input type="tel" placeholder="Phone" value={reservationForm.phone} onChange={(e) => setReservationForm({ ...reservationForm, phone: e.target.value })} className="w-full px-4 py-3 border rounded-lg" required />
            <select value={reservationForm.slotId} onChange={(e) => setReservationForm({ ...reservationForm, slotId: e.target.value })} className="w-full px-4 py-3 border rounded-lg" required>
              <option value="">Select Time Slot</option>
              {slots.map(slot => <option key={slot.id} value={slot.id}>{slot.date} at {slot.time} ({slot.capacity - slot.booked} left)</option>)}
            </select>
            <input type="number" min="1" max="10" value={reservationForm.guests} onChange={(e) => setReservationForm({ ...reservationForm, guests: parseInt(e.target.value) })} className="w-full px-4 py-3 border rounded-lg" required />
            <button type="submit" disabled={isSaving} className="w-full px-6 py-4 bg-amber-600 text-white rounded-lg font-semibold disabled:opacity-50">{isSaving ? "..." : "Book Table"}</button>
          </form>
        </div>
      </section>
      <footer id="contact" className="bg-stone-900 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div><h3 className="text-2xl font-bold mb-4">Verde Hut</h3><p className="text-stone-400 whitespace-pre-line">{websiteData?.footer.address}</p></div>
          <div><h4 className="text-lg font-semibold mb-4 uppercase">Contact</h4><p className="text-stone-400">{websiteData?.footer.phone}</p><p className="text-stone-400">{websiteData?.footer.hours}</p></div>
          <div><h4 className="text-lg font-semibold mb-4 uppercase">Follow</h4><div className="flex gap-4"><a href={websiteData?.footer.instagram} className="text-stone-400 hover:text-amber-600">Instagram</a><a href={websiteData?.footer.facebook} className="text-stone-400 hover:text-amber-600">Facebook</a></div></div>
        </div>
      </footer>
    </div>
  );
}

export default App;
