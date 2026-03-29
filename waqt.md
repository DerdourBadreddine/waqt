# 🟢 PROJECT 1 — EASY

## Waqt (وقت) — The Smart Islamic Companion App

---

### 🔍 The Real Problem It Solves

Every Muslim Algerian uses at least 3-4 separate apps: one for prayer times, one for the Quran, one for Dhikr counters, and maybe a calendar for Ramadan. None of them are built for Algeria specifically — they show wrong wilaya names, use Gulf Arabic transliterations, and are filled with ads. There is no single clean, respectful, and accurate Islamic companion app built with Algerian geography and culture in mind.

### 👥 Who Will Use It

- Muslim Algerians aged 16–60 (nearly the entire population)
- University students who want prayer reminders during class schedules
- People fasting during Ramadan who need Suhoor/Iftar times per wilaya
- Anyone who wants a Quran reader without intrusive ads

### 🇩🇿 Why Algeria Specifically Needs This

Algeria has 58 wilayas with different geographic coordinates. Fajr and Isha time differences between Tamanrasset and Annaba can exceed 30 minutes. Generic apps either use a single calculation method for all of Algeria or pull incorrect times. The Ministry of Religious Affairs (Ministère des Affaires Religieuses) publishes official prayer time tables that no app properly integrates. This gap is real and frustrating.

### ✨ What Makes It Different

- Times sourced from or verified against official Algerian Ministry data
- Built-in Wilaya selector with all 58 wilayas
- Offline-first: works without internet once loaded
- No ads, no noise, clean minimalist UI in French and Arabic (RTL support)
- Ramadan mode: Suhoor countdown, Iftar countdown, 30-day Hizb tracker

### 💡 How It Could Grow

- PWA → Mobile app (React Native later)
- Add a mosque finder using OpenStreetMap (free)
- Add community Khutbah (sermon) notes sharing
- White-label it for mosques or Islamic schools

---

### 🎯 Core Features (Detailed)

1. **Prayer Times Engine** — Calculate all 5 prayers using Adhan.js (open-source JS library) with Algerian coordinates per wilaya. Let users pick calculation method (Algerian Ministry standard vs ISNA vs others).
2. **Quran Reader** — Integrate the free Quran API (api.quran.com) for full Arabic text + French translation. Add bookmarks, last read position saved locally.
3. **Dhikr Counter** — Digital tasbih with haptic feedback. Save custom Adhkar. Track daily count.
4. **Ramadan Mode** — Toggle that activates a Ramadan-specific dashboard: Suhoor time, Iftar countdown, current Hizb/Juz tracker for Quran completion in 30 days.
5. **Notification System** — Browser push notifications (PWA) for Adhan times, customizable per prayer.
6. **Hijri Calendar** — Full Hijri/Gregorian dual calendar with Islamic events marked.

---

### 🔧 Technical Breakdown

**Frontend (React)**

```
src/
  components/
    PrayerCard/         # Shows next prayer + countdown timer
    QuranReader/        # Surah list, verse display, bookmark system
    DhikrCounter/       # Tasbih with animations
    RamadanDashboard/   # Seasonal mode
    WilayaPicker/       # Dropdown with all 58 wilayas + coordinates
  hooks/
    usePrayerTimes.js   # Wraps Adhan.js calculation
    useLocalStorage.js  # Offline-first state
  context/
    SettingsContext.js  # Language, wilaya, calculation method
```

- Use `adhan` npm library for prayer calculation (no backend needed for times)
- RTL layout support via `dir="rtl"` on Arabic components
- Service Worker for PWA + offline caching
- Tailwind CSS for clean design

**Backend (Node.js)**

```
routes/
  /api/quran          # Proxy to api.quran.com (cache responses)
  /api/user           # Save user preferences, bookmarks
  /api/notifications  # Web push subscription management
middleware/
  auth.js             # JWT
  cache.js            # Redis/in-memory caching for Quran data
```

**Database**: MongoDB Atlas Free Tier

- Flexible schema for user preferences, bookmarks
- No complex relations needed
- Free 512MB is more than enough

**Authentication**: Email/Password with JWT. Optional: Google OAuth via Passport.js

**AI Feature**: Use a free LLM API to add an "Ask about this Ayah" feature — user taps a verse, asks a question, gets a context-aware Islamic explanation. Use Anthropic free tier or Groq (free tier available).

**Deployment Plan**

- Frontend: Vercel (free, automatic deploys from GitHub)
- Backend: Railway.app (free tier, 500 hours/month) or Render.com
- Database: MongoDB Atlas M0 Free
- Domain: `waqt.app` or `waqt.dz` — use Namecheap with GitHub Student Pack for free .me domain, or buy `.dz` domain from ANDS for ~1500 DZD/year

**Cost**: **~0 DZD/month** during development and early production

---

### 💰 Monetization Potential

- Tip jar / voluntary donation (Sadaqah model — very fitting)
- Premium Quran features (audio recitations, advanced tajweed highlighting)
- Mosque partnership — list mosques, paid listings
- Sponsored Duas / Islamic school content

### ⚠️ Risks & Limitations

- Religious sensitivity: keep content strictly accurate, don't improvise Fatwas with AI
- Prayer time accuracy is critical — verify calculations manually
- Competition from established apps (Muslim Pro, Athan) — differentiate on Algerian specificity and no-ads

---

---
