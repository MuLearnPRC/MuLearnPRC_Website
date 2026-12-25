# MuLearn PRC — Official Website Manager Handbook (2026 Edition)

Welcome to the repository for the **MuLearn PRC (Providence College of Engineering)** campus chapter website. Built as a zero-build vanilla HTML, CSS, and JavaScript web application backed by live Google Sheets CSV feeds, it showcases our Execom team, real-time Karma Leaderboard, chapter milestones (2022–2026), events posters, and photo gallery.

---

## 1. Repository Architecture

| File | Role | Notes / Cache Tag |
| :--- | :--- | :--- |
| [index.html](index.html) | Core layout & semantic section structure | Includes `<meta name="referrer" content="no-referrer">` for Google Drive thumbnails |
| [style.css](style.css) | Neo-Brutalist Poster & Paper-Grid design system | `style.css?v=19` — MuLearn Purple palette + scrollable leaderboard + interactive grab marquees |
| [app.js](app.js) | Theme switcher, mobile drawer, scroll-spy, scrubbed GSAP reveals, draggable marquees, Events loader | `app.js?v=11` |
| [execom.js](execom.js) | Renders the Execom Member grid dynamically from Google Sheets | `execom.js?v=5` |
| [leaderboard.js](leaderboard.js) | Renders sorted Karma rankings & total chapter Karma from Google Sheets | `leaderboard.js?v=5` |
| [gallery.js](gallery.js) | Builds the 3-row alternating marquee gallery from Google Sheets | `gallery.js?v=4` |
| `gsap.min.js` & `ScrollTrigger.min.js` | Bundled GSAP animation runtime | Local offline vendor scripts |
| `papaparse.min.js` | Client-side CSV parser for live Google Sheets endpoints | Local offline vendor script |
| `assets/` | Local static graphics (`logo.png`, `hero_team.png`) | Transparent MuLearn badge logo |
| `favicon.png` & `favicon.ico` | Transparent browser & Apple Touch favicons | Root icons referenced by `index.html` |

> **Important:** Do **not** remove `<meta name="referrer" content="no-referrer">` from `index.html` or `referrerpolicy="no-referrer"` on dynamically loaded Drive images. Chromium blocks external `lh3.googleusercontent.com/d/...` embeds with `ERR_BLOCKED_BY_ORB` if HTTP referrer headers are sent.

---

## 2. Visual Design System (MuLearn Purple Neo-Brutalist Poster)

The visual direction combines **MuLearn's brand Purple** with a **Neo-Brutalist Graph-Grid Poster aesthetic**:

- **Light Mode (Default):**
  - Canvas Paper Grid (`34px x 34px`): `#f6f1fc` lavender-ivory background with subtle `rgba(91, 33, 182, 0.062)` graph lines
  - Hero & Genesis CTA Banner: `#7c3aed`–`#6d28d9` royal violet with canary gold (`#fde047`), mint-teal (`#2dd4bf`), and rose (`#f472b6`) geometric accents, and a full-width `#111111` scrolling ticker
  - Alternating High-Contrast Bands: `#eae0fa` deep lavender (Execom + Leaderboard, Events, About Pillars) and `#2dd4bf` mint-teal (Community Voices with contrasting cream and obsidian cards)
  - Hard Outlined Chrome: `2.5px–3px solid #111111` borders and crisp `4px–8px` offset block shadows (`#111111` / `#fde047`) with zero soft blur haze
- **Dark Mode (`[data-theme="dark"]`):**
  - Preserves crisp poster framing in a Midnight Violet palette (`#0f0b1a` deep midnight paper grid, `#191429` plum charcoal card surfaces, `#c4b5fd` lavender outlines, `#fde047` gold highlights, `#0f4c46` emerald-teal Voices band) toggled via `#themeToggle` and `#mobileThemeToggle`.
- **Typography:**
  - Display: `Space Grotesk` (700–800, uppercase dual-layer stroke+solid hero display)
  - Body: `Inter` / `Plus Jakarta Sans`
  - Technical Labels & Telemetry: `JetBrains Mono`

---

## 3. Live Google Sheets Integrations

All content updates dynamically without touching code by editing the linked Google Sheets (shared as *Anyone with the link can view*):

| Section | Script File | Sheet ID | Expected Columns / Notes |
| :--- | :--- | :--- | :--- |
| **Execom Members** | `execom.js` | `15HUWRhfpYHVxINOAzEvz2eF0t3o5EHgj` | Member Name, Role, Photo Drive URL |
| **Karma Leaderboard** | `leaderboard.js` | `1aZSfgWH9AKmDjOsUasiYE29tMsAC8jR1` | Member Name, Level, MuID, Karma Points |
| **Events Poster Marquee** | `app.js` | `1k9kTBNXbByQWnK34ChZGNjt6FGqRC5smw4g7mYnZXl0` | Google Drive image links rendered in an adaptive zero-crop Hero -> Paired bento sequence |
| **Community Gallery** | `gallery.js` | `1bseK0dgDdbsBYoHn4nx28zqTcbMRFcDA` | Event photos arranged across 3 alternating scrolling tracks |

### Cache Busting After Code Edits
Whenever you modify `style.css` or any `.js` file, increment its query parameter (`?v=...`) in `index.html` so returning visitors fetch the latest asset immediately.

---

## 4. Sections & Content Checklist

1. **Header (`<header class="navbar-header">`)**: Sticky top bar with transparent chapter logo, section scroll-spy nav links, light/dark toggle (`#themeToggle`), and responsive mobile drawer (`#mobileDrawer`).
2. **Hero (`#home`) & Ticker Strip**: Dual-layer headline, live Google Sheet KPI sync (`#hero-stat-members`, `#hero-stat-karma`), tilted team photo showcase (`#heroTiltCard`), floating progress mini-card, and infinite `#111111` marquee ticker.
3. **Manifesto & Stats Bento**: Highlighted chapter manifesto and 4 KPI cards syncing live totals.
4. **Execom & Karma Leaderboard (`#execom`, `#karma`)**: Two-column layout pairing Execom cards with a sticky, bounded-height scrollable scoreboard featuring a sticky header and rank medallions.
5. **Our Journey (`#timeline`)**: Horizontal 5-stage milestone strip covering **2022 through 2026** (*Genesis 3.0 & Regional Scale*).
6. **Events (`#events`)**: Zero-crop adaptive height marquee preserving portrait, square, and landscape poster proportions.
7. **Community Voices (`#voices`)**: Teal poster band featuring member testimonials in contrasting cream & obsidian cards.
8. **Gallery (`#gallery`)**: Multi-track infinite photo showcase.
9. **About Us (`#about`)**: 4 core pillars (`LEARN`, `BUILD`, `SHARE`, `CONNECT`) with purple, mint-teal, obsidian/lilac, and rose top border accents.
10. **Genesis 3.0 Banner & Footer (`#contact`)**: High-contrast CTA poster featuring the rotating `GENESIS 3.0 // 2026` seal and official chapter links:
    - Instagram: `https://instagram.com/mulearn.prc`
    - LinkedIn: `https://www.linkedin.com/company/mulearn-prc/`
    - Email: `mailto:prc.mulearn@providence.edu.in`

---

## 5. Local Preview & Git Workflow

Run any static HTTP server from this folder (avoid opening `index.html` via `file://`, as CSV fetches and Drive referrers require HTTP/HTTPS):

```powershell
npx serve .
```

All commits must follow clean per-file commits with the chapter author attribution (`RYuK006`).
