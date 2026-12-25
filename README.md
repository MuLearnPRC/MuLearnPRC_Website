# MuLearn PRC Official Website

> **Official web portal for the μLearn chapter at Providence College of Engineering (PRC).**  
> Built for clean community showcase, live Execom recognition, real-time Karma Leaderboard telemetry, and adaptive event storytelling.

---

## 📋 Manager's Executive Summary

Welcome to the **MuLearn PRC Website** repository. This document is the operational handbook for incoming chapter leads, technical leads, and web maintainers.

The website uses a **zero-build, serverless static architecture**:
- **Zero Build Tools Required:** Pure HTML5, CSS3, and Vanilla ES6+ JavaScript. No Node bundlers, Vite/Webpack pipelines, or compilation steps to maintain.
- **Google Sheets Headless CMS:** Executive Committee cards, the Karma Leaderboard, Events marquee, and the Gallery stream pull live from **Google Sheets via CSV export** on page load. Update spreadsheets to update the site immediately.
- **Synthesized Architectural Grid & Dual Themes:** Crisp `32px` grid + dot-node backdrop with ambient radial spotlights seamlessly transitioning between Daylight Violet Light Mode and Editorial Cyber-Obsidian Dark Mode.
- **Rich Editorial Motion:** GSAP + ScrollTrigger staggered section choreography, 3D cursor-reactive Hero tilt (`#heroTiltCard`), radial card hover spotlights, and `prefers-reduced-motion` accessibility support.
- **Zero-Crop Event Poster Framing:** Adaptive bento framing dynamically hugs each poster's natural aspect ratio (1:1 square, 4:5 portrait, or landscape) without awkward cropping.

---

## 🗂️ Repository Structure

```
MuLearnPRC_Website/
├── index.html              # Semantic HTML entry point, meta referrer policy & section layout
├── style.css               # Design tokens, dual-theme grid backdrop, glass cards, adaptive bento
├── app.js                  # Core engine: theme switcher, drawer, 3D Hero tilt, GSAP & Events loader
├── execom.js               # Fetches & renders Executive Committee member cards from CSV
├── leaderboard.js          # Fetches, sorts & animates the Karma Leaderboard from CSV
├── gallery.js              # Fetches & renders the 3-row horizontal infinite gallery from CSV
│
├── events_urls.json        # Offline backup of Event poster URLs
├── gallery_urls.json       # Offline backup of Gallery showcase URLs
├── favicon.png / .ico      # Transparent μ brand favicons
│
├── assets/                 # Static visual assets
│   ├── logo.png            # Transparent MuLearn PRC navbar logo
│   ├── favicon.png         # Backup transparent favicon asset
│   └── hero_team.png       # Hero section featured team photo
│
├── gsap.min.js             # GSAP animation core library
├── ScrollTrigger.min.js    # GSAP ScrollTrigger plugin
├── papaparse.min.js        # High-performance client-side CSV parser
└── README.md               # Manager's handbook & documentation
```

---

## 🛠️ Technology Stack

| Layer | Technology | Role & Purpose |
| :--- | :--- | :--- |
| **Markup** | HTML5 (Semantic) | Accessible sections, `<meta name="referrer" content="no-referrer">`, modular layout |
| **Typography** | Google Fonts | `Space Grotesk` (Display), `Plus Jakarta Sans` (Body), `JetBrains Mono` (Telemetry/Meta) |
| **Styling** | CSS3 Custom Properties | Architectural grid backdrop, dual Light/Dark glass tokens, spotlight `::before` shaders |
| **Logic** | Vanilla JavaScript (ES6+) | Direct DOM rendering, CSV parsing, 3D pointer perspective & card spotlights |
| **Animation** | GSAP + ScrollTrigger | Staggered section & card scroll reveals (`once: true`, `clearProps` safe) |
| **Data Storage** | Google Sheets | Headless live CMS for leads and chapter managers |
| **Media Delivery** | Google Drive CDN | Direct edge-cached loading via `lh3.googleusercontent.com/d/{FILE_ID}` |

---

## 📊 Live Google Sheets Data Integration (Manager's Guide)

All dynamic data updates live on refresh by editing the connected Google Sheets.

### Connected Google Sheets Overview

| Section | Script & Line | Active Google Sheet ID | Purpose |
| :--- | :--- | :--- | :--- |
| **Execom Members** | `execom.js` (Line 2) | `15HUWRhfpYHVxINOAzEvz2eF0t3o5EHgj` | Leadership team cards and roles |
| **Karma Leaderboard** | `leaderboard.js` (Line 2) | `1aZSfgWH9AKmDjOsUasiYE29tMsAC8jR1` | Student karma rankings, points, MuIDs & levels |
| **Events Marquee** | `app.js` (Line 322) | `1k9kTBNXbByQWnK34ChZGNjt6FGqRC5smw4g7mYnZXl0` | Adaptive zero-crop bento event marquee (`eventsTrack`) |
| **Dynamic Gallery** | `gallery.js` (Line 3) | `1bseK0dgDdbsBYoHn4nx28zqTcbMRFcDA` | 3-row infinite showcase photo stream |

---

### Sheet Schemas & Formatting Rules

#### 1. Execom Sheet (`execom.js`)
- **Expected Columns (Case-Sensitive):**
  ```csv
  Team,Role,Name,Photo Link
  Campus Leadership,Campus Lead,Georgy Benoy,https://drive.google.com/uc?id=...
  Campus Leadership,Campus Co-Lead,Jesty Jose,https://drive.google.com/uc?id=...
  ```
- **Initials Fallback:** Missing or private photos gracefully fall back to styled gradient initials circles.

#### 2. Karma Leaderboard Sheet (`leaderboard.js`)
- **Expected Columns (Case-Sensitive):**
  ```csv
  full_name,muid,karma,rank,level,join_date,last_karma_gained,graduation_year,department,is_alumni,ig_count,lc_count
  ```
- **Features:** Auto-sorts ascending by rank, awards Top 3 medals (`🥇🥈🥉`), aligns Karma with `tabular-nums`, and dynamically totals chapter Karma into the Hero/Stats count-up ticker.

#### 3. Events Marquee Sheet (`app.js`)
- **Expected Structure:** Single column of Google Drive image URLs in Column A:
  ```csv
  https://drive.google.com/file/d/{FILE_ID}/view?usp=sharing
  ```
- **Scalable Adaptive Bento:** Alternates full-height hero posters with 2-stacked paired columns (`Hero ↔ Paired`), dynamically adapting to each image's aspect ratio for any photo count (`10` to `50+`). Falls back to `events_urls.json` if offline.

#### 4. Gallery Sheet (`gallery.js`)
- **Expected Structure:** Single column of Google Drive image URLs in Column A, split evenly across three alternating marquee tracks (`scrollLeft` / `scrollRight`).

---

### ⚠️ Google Drive Image Loading & ORB Policy

Standard Drive links (`drive.google.com/uc?export=view&id=...`) can fail due to 302 redirects and Chromium **Opaque Response Blocking (`ERR_BLOCKED_BY_ORB`)** when an HTTP `Referer` header is sent.

This codebase solves both reliability issues using:
1. Direct CDN edge URLs: `https://lh3.googleusercontent.com/d/{FILE_ID}`
2. Global referrer suppression in `index.html`: `<meta name="referrer" content="no-referrer">`

> **Required Sharing Permission:** Every connected Google Sheet and Drive image folder/file must be shared as **"Anyone with the link → Viewer"**.

---

## 💻 Local Development & Testing

```bash
git clone https://github.com/MuLearnPRC/MuLearnPRC_Website.git
cd MuLearnPRC_Website
npx serve .
```

> Use a local HTTP server (`npx serve .`, `python -m http.server 8000`, or VS Code **Live Server**) rather than opening `file://` directly so PapaParse CORS requests to Google Sheets execute properly.

---

## 🎨 Design System & Customization

### Dual-Theme CSS Variables (`style.css`)
Theme state is stored in `localStorage('theme')` (`light` / `dark`) and applied via `<html data-theme="...">`:
- **Light Mode (`:root`):** Soft daylight lilac canvas (`#f7f6fc`), crisp violet accents (`#6d28d9` / `#5b2eff`), frosted white cards (`rgba(255, 255, 255, 0.86)`), hairline borders, diffused layered shadows.
- **Dark Mode (`[data-theme="dark"]`):** Deep cyber-obsidian canvas (`#07080e`), electric violet + cyan highlights (`#8b5cf6` / `#22d3ee`), translucent glass slabs (`rgba(15, 18, 32, 0.72)`), radial spotlights & architectural `32px` grid texture.

### Cache Busting
Whenever updating `style.css` or JS files, bump the query versions in `index.html` (currently `style.css?v=10`, `app.js?v=8`, `leaderboard.js?v=5`, `execom.js?v=5`, `gallery.js?v=3`).

---

## 🔍 Troubleshooting Guide

1. **Google Sheets data doesn't load (`Failed to load data`):**
   - Confirm the sheet sharing is **"Anyone with the link can view"** and column headers match the exact schema.
   - Verify you are testing over `http://` (not raw `file://`).
2. **Drive photos show fallback initials or placeholders:**
   - Ensure `<meta name="referrer" content="no-referrer">` remains present in `index.html` `<head>` and that the Drive files are publicly readable.
3. **Old styles persist after editing CSS/JS:**
   - Increment `?v=N` in `index.html` before committing.

---

## 🤝 Repository & Governance

- **Organization Repository:** [`MuLearnPRC/MuLearnPRC_Website`](https://github.com/MuLearnPRC/MuLearnPRC_Website)
- **Primary Branch:** `main`
- **Author:** **RYuK006**
- **Chapter Contact:** `prc.mulearn@providence.edu.in` • [@mulearn.prc](https://instagram.com/mulearn.prc) • [LinkedIn](https://www.linkedin.com/company/mulearn-prc/)
