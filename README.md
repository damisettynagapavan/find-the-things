# FINDMATE INDIA

**Lost Something? Let AI Help You Find It.**  
*Find What Matters. Return What Belongs.*

FINDMATE INDIA is an AI-assisted, privacy-first, nationwide Lost & Found recovery platform covering **all 28 Indian States and all 8 Union Territories**.

---

## 1. Folder Structure

```text
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
├── .env.example
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql   # 12 tables + indexes + RLS policies
└── src/
    ├── App.tsx                      # Root shell & lazy-loaded views
    ├── main.tsx
    ├── index.css                    # Tailwind + glassmorphism styles
    ├── types/index.ts               # Core TypeScript interfaces
    ├── context/AppContext.tsx       # State, auth, matching, claims, chat, admin
    ├── data/
    │   ├── indiaLocations.ts        # All 28 States + 8 UTs, districts, cities, PIN validation
    │   ├── indiaLocations.test.ts
    │   └── demoData.ts              # Clearly labelled DEMO sample reports
    ├── lib/
    │   ├── matchingEngine.ts        # Weighted multi-signal AI matching + local fallback
    │   ├── matchingEngine.test.ts
    │   ├── imageUtils.ts            # File validation & client-side compression
    │   └── supabaseClient.ts        # Safe Supabase client initialization
    ├── components/
    │   ├── FindMateLogo.tsx         # Original SVG logo (pin + magnifier + AI sparkle)
    │   ├── Navbar.tsx               # Responsive nav, theme toggle, notifications
    │   ├── Footer.tsx               # Support, Privacy, and Terms modals
    │   ├── LocationSelector.tsx     # Cascading State -> District -> City -> PIN
    │   ├── ReportCard.tsx           # Public item card with DEMO badge
    │   ├── IndiaMapView.tsx         # Built-in privacy-safe India coordinate map
    │   └── ClaimModal.tsx           # Private ownership verification questions
    └── pages/
        ├── HomePage.tsx
        ├── ExplorePage.tsx
        ├── ReportFormPage.tsx       # Multi-step Lost & Found forms
        ├── MatchesPage.tsx          # Smart Match Dashboard
        ├── DashboardPage.tsx        # User Dashboard (Reports, Claims, Chat, Settings)
        ├── AdminPage.tsx            # Role-gated Admin Moderation Panel
        ├── AuthPage.tsx             # Login, Register, Reset, Demo Quick-Login
        └── InfoPages.tsx            # How It Works & Safety Guidelines
```

---

## 2. Local Development Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the development server:**
   ```bash
   npm run dev
   ```
3. By default (without `.env.local`), the app runs in **DEMO MODE** with `localStorage` persistence and clearly labelled `DEMO` sample reports (Kadapa, Rajampet, Tirupati, Hyderabad, Bengaluru).

---

## 3. Backend Setup Instructions (Supabase + PostgreSQL)

1. Create a new project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase dashboard and run:
   - `supabase/migrations/001_initial_schema.sql`
   This creates all 12 tables (`profiles`, `lost_reports`, `found_reports`, `item_images`, `possible_matches`, `ownership_claims`, `conversations`, `messages`, `notifications`, `saved_searches`, `user_reports`, `admin_audit_logs`), indexes, and Row-Level Security (RLS) policies.
3. Create a Storage bucket named `item-images` with public read access and authenticated upload rules (max 5 MB, JPG/PNG/WEBP).
4. Copy `.env.example` to `.env.local` and fill in:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
5. Restart `npm run dev`.

---

## 4. Testing Instructions

Run the Vitest unit test suite (covers the India Locations dataset, PIN validation, and AI Matching Engine):
```bash
npm test
```

Build for production:
```bash
npm run build
```

---

## 5. Deployment Instructions

1. Push the repository to GitHub/GitLab.
2. Connect the repository to **Vercel**, **Netlify**, or **Cloudflare Pages**.
3. Set Build Command: `npm run build` and Output Directory: `dist`.
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the hosting provider's Environment Variables settings.

---

## 6. Features Requiring External API / Service Configuration

| Feature | Built-in Fallback | External Configuration Required for Production |
| :--- | :--- | :--- |
| **Database, Auth & Image Storage** | Clearly labelled `DEMO` mode with `localStorage` | Supabase (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) |
| **AI Image / Vision Similarity** | Local Weighted Heuristic & Token Similarity | Server-side Edge Function (`VITE_AI_MATCH_ENDPOINT`) calling a Vision/Embedding API (paid APIs require your own key stored server-side only) |
| **Interactive Map** | Built-in India SVG Coordinate Cluster Map | Optional Mapbox (`VITE_MAPBOX_PUBLIC_TOKEN`) or OpenStreetMap tile provider |
| **Email / SMS / Push Notifications** | In-app notification center | Supabase Auth SMTP, Twilio/MSG91 (SMS), or Web Push VAPID keys |
| **Google OAuth** | Email/Password + Demo Quick-Login | Google Cloud OAuth credentials configured in Supabase Auth |
