# ANTARDRISTI — The Human Side of Leadership

Interactive mobile-first leadership discovery experience for **Bangalore Development Authority (BDA)** Day 02, powered by **Rareminds**.

- **Event Date:** 15 December 2026
- **Venue:** Bannerghatta Nature Camp
- **Facilitator:** Dr. Subhashini Ramaswamy

## Architecture

- **Frontend:** React + TypeScript + Vite + Tailwind CSS (`src/`)
- **Same-Origin Proxy:** Cloudflare Pages Function (`functions/api/submit.ts`) at `POST /api/submit`
- **Backend & Storage:** Google Apps Script (`google-apps-script/Code.gs`) -> Google Sheets (`Participant Responses`)

## Local Development

```bash
npm install
npm test
npm run build
npm run dev
```

For full deployment instructions (Google Sheets, Apps Script, Cloudflare Pages, and QR code generation), see [DEPLOYMENT.md](./DEPLOYMENT.md).
