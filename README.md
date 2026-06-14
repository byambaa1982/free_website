# Tulga Erdene — Personal Portfolio

A React + Tailwind CSS personal portfolio for **Tulga Erdene**, Product Designer & Social Influencer. Bilingual (English / Mongolian), fully responsive, and ready to deploy on Vercel.

---

## Choose Your Design

Three design directions are available. Pick the one you want to build toward and drop its reference image as `design.png`.

### V1 — Real Estate / Professional Light
![Design V1](design-v1.png)
Clean white layout, editorial typography, property-card grid. Great for a **professional services** or **consulting** look.

---

### V2 — Dark Cinematic (Current)
![Design V2](design-v2.png)
Dark background with pink/coral accents, glassmorphism cards, floating badges. The current codebase is built on this design — premium, influencer-style.

---

### V3 — Lifestyle / Bold Color
![Design V3](design-v3.png)
Vibrant, high-energy layout with large imagery and bold section breaks. Great for a **content creator** or **travel influencer** look.

---

## How to switch designs

1. Open `prompt.md` and update the **Design Style** section to describe your chosen version.
2. Replace `design.png` with your target design image (rename `design-v1.png` → `design.png`, etc.).
3. Update colors in `tailwind.config.js` (accent color) and `src/index.css` (background).
4. Adjust component layout in `src/components/Hero.jsx` and `src/components/Services.jsx` as needed.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI components |
| Vite | Build tool & dev server |
| Tailwind CSS | Utility-first styling |
| Vercel | Hosting & deployment |

---

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Deploy on Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import this repo.
3. Framework Preset: **Vite** (auto-detected).
4. Click **Deploy** — done.

The `vercel.json` SPA rewrite rule is already included.
