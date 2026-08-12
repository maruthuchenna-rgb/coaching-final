# Stackly Sports Coaching Platform

A premium, modern, highly animated, and fully responsive multi-page sports platform designed for **Stackly**. The project is dedicated to professional sports coaching, training, tournaments, and athlete management, with a specific focus on volleyball athletics.

---

## 🛠 Technology Stack

The project is built entirely on the frontend and runs directly by opening `index.html` in any modern web browser. No backend frameworks, node builds, or compilation are required.

*   **HTML5** - Clean, semantic markups.
*   **CSS3** - Custom style system, responsive breakpoints overrides, and keyframe animations.
*   **Bootstrap 5.3.2** - Responsive grids, components, tables, and spacing controls.
*   **JavaScript (ES6)** - Pure client-side interactions, form validations, and dashboard triggers.
*   **GSAP 3.12.2 & ScrollTrigger** - Handles text reveals, parallax blocks, staggering lists, and the premium 3D scroll-driven hero composition.
*   **Chart.js** - Dynamic data rendering for the Admin and Coach SaaS dashboards.
*   **Font Awesome 6.4.2** - Modern sports, whistle, charting, and navigation icons.
*   **Google Fonts** - *Plus Jakarta Sans* for editorial, high-contrast headings and body copy.

---

## 📁 File Structure

```text
stackly-sports/
├── index.html               # Home (3D Hero scroll, leagues, standings, marquee, trending)
├── about.html               # About (Intro stats counters, team unity statement, warriors grid)
├── our-sports.html          # Our Sports (Visual floating composites, discipline grids)
├── services.html            # Services (Numbered coaching plans catalog, statistics totals)
├── blog.html                # Blog (Search filter widgets, sidebar widgets, tags, page selectors)
├── contact.html             # Contact (Iframe map integration, validation forms, custom feedback alert)
├── login.html               # Login (Role selection: Admin/Coach redirects)
├── signup.html              # Signup (User account registrations form details)
├── admin-dashboard.html     # Admin SaaS Dashboard (Growth graphs, register table, checklist)
├── coach-dashboard.html     # Coach SaaS Dashboard (Perform comparisons, sessions timeline, player cards)
├── 404.html                 # 404 Out of Play (Rotating volleyball, return link)
├── README.md                # Documentation guide
│
├── css/
│   ├── style.css            # Root variables, buttons, global structures, headers, footers
│   ├── animations.css       # Keyframes, sponsor marquees, custom swipes, floating scripts
│   ├── responsive.css       # Responsive rules, hamburger overlays, collapsible dashboards
│   ├── login.css            # Glassmorphic card styling, role selector indicators
│   └── dashboard.css        # SaaS layouts, dark sidebars, statistics blocks, athlete profile cards
│
└── js/
    ├── main.js              # Sticky scroll handles, hamburgers menu overlays, preloader fading
    ├── animations.js        # GSAP text reveals, scroll image sweeps, numeric loops
    ├── home.js              # 3D Scrub ScrollTrigger setup, interactive cursor tilts
    ├── auth.js              # Redirect selectors, password checks, forms validation triggers
    ├── blog.js              # Simulated query searches, page scrolls
    ├── contact.js           # Form validations, success notifications injection
    └── dashboard.js         # Mobile sidebar drawers, Chart.js instances, task calculations
```

---

## 🎨 Color Palette & Design Tokens

*   **Primary Dark:** `#191725`
*   **Deep Dark:** `#151321`
*   **Secondary Dark:** `#242133`
*   **Primary Accent Yellow:** `#FFB800`
*   **Bright Yellow:** `#FFC400`
*   **Light Background:** `#F5F4F9`
*   **White:** `#FFFFFF`
*   **Dark Text:** `#17151F`
*   **Muted Text:** `#777481`
*   **Border:** `#DDDCE3`
*   **Glass Background:** `rgba(255,255,255,0.08)`
*   **Gradient:** `linear-gradient(135deg, #FFB800, #FF8A00)`

---

## 🚀 Key Dynamic Features

1.  **Home Hero 3D Scroll:** Pinned hero viewport scrubbing that translates volleyball cards in 3D camera depth (`translateZ`), rotates them, and scales typography out of viewport bounds.
2.  **Mouse-Tilt Parallax:** Moving the cursor over the Home Hero causes player cards and the volleyball to rotate on X/Y axes in real time, relative to the viewport center.
3.  **Role Selection Redirection:** Selecting `ADMIN` or `COACH` cards on the login screen applies glowing border highlights and custom icons, redirecting the user to `admin-dashboard.html` or `coach-dashboard.html` using a GSAP page wiper overlay sequence.
4.  **Simulated SaaS Dashboard Modules:** 
    *   Dynamic bar & line charting for athlete metrics.
    *   Interactive client-side task setup tracker which updates a progress bar.
    *   Interactive search bars.
