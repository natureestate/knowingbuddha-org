# Knowing Buddha Organization

เว็บไซต์ redesign ของ [Knowing Buddha Organization](https://knowingbuddha.org/) สร้างด้วย TanStack Start, Tailwind CSS v4, และ deploy บน Cloudflare Workers

## Tech Stack

- **Framework:** [TanStack Start](https://tanstack.com/start) (React SSR)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + Material Design 3 color tokens
- **Icons:** [Lucide React](https://lucide.dev/)
- **Build:** [Vite 8](https://vite.dev/)
- **Deploy:** [Cloudflare Workers](https://workers.cloudflare.com/)
- **Fonts:** Noto Serif + Manrope (Google Fonts)

## Pages

| Route | หน้า |
|---|---|
| `/` | Home - หน้าแรก |
| `/biography` | The Buddha's Biography - ประวัติพระพุทธเจ้า |
| `/teachings` | Core Teachings & Meditation - คำสอนหลักและการทำสมาธิ |
| `/dos-and-donts` | Dos & Don'ts - สิ่งที่ควรและไม่ควรทำต่อพระพุทธรูป |
| `/get-involved` | Get Involved & Support Us - ร่วมสนับสนุน |

## Project Structure

```
app/
├── client.tsx              # Client-side hydration entry
├── router.tsx              # TanStack Router config
├── ssr.tsx                 # SSR entry (Cloudflare Workers)
├── styles/
│   └── app.css             # Tailwind + custom theme
├── components/
│   ├── icon.tsx            # Lucide icon wrapper
│   ├── navbar.tsx          # Navigation bar
│   ├── footer.tsx          # Footer
│   └── home/               # Home page sections
│       ├── hero-section.tsx
│       ├── mission-section.tsx
│       ├── core-pillars-section.tsx
│       ├── news-section.tsx
│       └── cta-section.tsx
└── routes/
    ├── __root.tsx           # Root layout (Navbar + Footer)
    ├── index.tsx            # Home page
    ├── biography.tsx        # Biography page
    ├── teachings.tsx        # Teachings page
    ├── dos-and-donts.tsx    # Dos & Don'ts page
    └── get-involved.tsx     # Get Involved page
```

## Getting Started

```bash
# ติดตั้ง dependencies
pnpm install

# เปิด dev server
pnpm dev

# รีสตาร์ท dev server (kill port 5173 แล้วเปิดใหม่)
pnpm restart

# Build สำหรับ production
pnpm build

# Preview ด้วย Wrangler (Cloudflare Workers local)
pnpm preview

# Deploy ขึ้น Cloudflare Workers
pnpm deploy

# ตรวจสอบ TypeScript
pnpm typecheck
```

## Design System

ใช้ Material Design 3 color tokens ที่ออกแบบผ่าน Google Stitch:

- **Primary:** `#755700` (Golden brown)
- **Secondary:** `#83514f` (Warm rose)
- **Tertiary:** `#675b3d` (Olive)
- **Surface:** `#fbf9f8` (Warm white)
- **Fonts:** Noto Serif (headlines) + Manrope (body)

## Deployment

Deploy อัตโนมัติผ่าน Cloudflare Workers:

```bash
pnpm deploy
```

Worker URL: `https://knowingbuddha-org.<your-subdomain>.workers.dev`

## License

Copyright Knowing Buddha Organization. All rights reserved.
