# Tendulkar Motors

Full-stack, mobile-first used bike dealership website built with Next.js 14 (App Router), Tailwind CSS, Supabase, and Cloudinary.

---

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router, TypeScript) |
| Styling | Tailwind CSS + Framer Motion |
| Database | Supabase (PostgreSQL) — falls back to in-memory store for dev |
| Images | Cloudinary (signed upload) — falls back to base64 preview for dev |
| Auth | JWT via `jose` + bcrypt (httpOnly cookie) |
| Animations | Three.js (hero), WOW.js (scroll), Framer Motion (transitions) |
| Deploy | Vercel |

---

## Local Setup

### 1. Clone & install

```bash
git clone <your-repo-url>
cd tendulkar_motors
npm install
```

### 2. Environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in values. The minimum required for local dev (no external services):

```env
NEXT_PUBLIC_SITE_NAME="Tendulkar Motors"
WHATSAPP_NUMBER="919876543210"        # digits only, with country code
NEXT_PUBLIC_WHATSAPP_NUMBER="919876543210"
PHONE_NUMBER="+91 98765 43210"
INSTAGRAM_URL="https://instagram.com/yourhandle"
AUTH_SECRET="any-random-32-char-string"

# Default login: admin / admin123
ADMIN_USERNAME="admin"
ADMIN_PASSWORD_HASH="$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LjZAP75Um/."
```

Leave `SUPABASE_*` and `CLOUDINARY_*` blank — the app auto-detects and falls back gracefully.

### 3. Run

```bash
npm run dev
```

- Site: http://localhost:3000  
- Admin: http://localhost:3000/admin  
- Login: `admin` / `admin123`

---

## Supabase Setup (Production)

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in the SQL editor
3. Add to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL="https://xxxx.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJ..."
SUPABASE_SERVICE_ROLE_KEY="eyJ..."
```

---

## Cloudinary Setup (Production)

1. Create a free account at [cloudinary.com](https://cloudinary.com)
2. Add to `.env.local`:

```env
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="123456789"
CLOUDINARY_API_SECRET="abc123..."
```

Images upload to the `tendulkar-motors/` folder. In dev without Cloudinary, images are stored as base64 data URLs (in-memory only, lost on restart).

---

## Custom Admin Password

Generate a bcrypt hash for your own password:

```bash
node -e "const b=require('bcryptjs'); b.hash('yourpassword',10).then(console.log)"
```

Paste the output into `ADMIN_PASSWORD_HASH` in `.env.local`.

---

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Add all environment variables in the Vercel dashboard under **Settings → Environment Variables**.

Set `NEXTAUTH_URL` / `NEXT_PUBLIC_SITE_URL` to your production domain.

---

## Project Structure

```
app/
  page.tsx              # Home
  bikes/                # Public bike listings + detail
  sell/                 # Sell Your Bike form
  about/
  contact/
  admin/                # Protected admin panel
    login/
    bikes/              # CRUD
    sell-requests/
  api/                  # REST API routes
components/
  Header.tsx
  Footer.tsx
  Hero3D.tsx            # Three.js hero
  BikeCard.tsx
  BikeFilters.tsx
  SiteShell.tsx         # Public layout wrapper
  SellForm.tsx
  Preloader.tsx
  FloatingWhatsApp.tsx
lib/
  store.ts              # Data layer (Supabase or in-memory)
  auth.ts               # JWT session
  cloudinary.ts
  types.ts
  utils.ts
  whatsapp.ts
  validators.ts         # Zod schemas
supabase/
  schema.sql
public/
  favicon.svg
  placeholder-bike.svg
```

---

## WhatsApp Integration

Inquiry links use the format:

```
https://wa.me/<number>?text=Hi, I'm interested in the [Bike] [Year] model. Can you share more details?
```

Set `WHATSAPP_NUMBER` and `NEXT_PUBLIC_WHATSAPP_NUMBER` to your WhatsApp business number (digits only, with country code, no `+`).
