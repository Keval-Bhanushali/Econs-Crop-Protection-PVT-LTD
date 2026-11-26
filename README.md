# Econs Crop Protection Pvt. Ltd. — One-Page Website

A responsive, modern one-page corporate and product showcase website for **Econs Crop Protection Pvt. Ltd.** (*"Advanced Fertilizers, Maximum Yield"* — founded in 2010, Ahmedabad & Bavla, Gujarat).

## Tech Stack
- **HTML5** (`index.html`) — Semantic single-page structure across 13 sections + interactive modals
- **CSS3** (`assets/css/style.css`) — Custom design tokens, responsive layout, scroll-fill typography, leaf masks, wave/produce/wheat dividers, and keyframe animations
- **Bootstrap 5.3.3 & Bootstrap Icons** (CDN) — Responsive grid, sticky navbar, accordion, and modals
- **jQuery 3.7.1 & Swiper 11** (CDN) — Category filtering, product & testimonial carousels, smooth scrolling, and form validation

## Project Structure
```text
Econs Crop Protection/
├── index.html                  # Main one-page website
├── README.md                   # Project documentation
└── assets/
    ├── css/
    │   └── style.css           # Unified theme, animations, parallax & responsive styles
    ├── js/
    │   └── main.js             # Bi-directional scroll reveals, parallax, Swiper, filters & forms
    └── images/                 # Official Econs logos, product packs, photography & botanical assets
        ├── econs-logo-web.png
        ├── econs-logo-mono.png
        ├── eco-*.webp          # Product pack shots (ECO FULVAT, DIAPTON, CALMAG, K-40, 18-17-18, VERDE)
        ├── produce-border.jpg
        ├── wheat-border.jpg
        ├── bg-leaf-branch.png
        ├── leaf-arrow.png
        └── ...
```

## Key Features & Sections
1. **Branded Preloader & Scroll Progress Bar** — Animated orbital SVG ring around the Econs logo plus a top gradient scroll indicator.
2. **Header & Hero Banner** — Official Econs logo, contact top bar (`Info@econscrop.com`, `+91-79-40396085`), Ken Burns hero background, floating trust card, organic wave divider, and rotating **`100% QUALITY • SINCE 2010 • ECONS`** stamp badge.
3. **Intro Video & Global Partnership Strip** — Interactive video overview modal trigger alongside Econs milestone badges (`14+ Years`, `10+ Global Ties`, `Gel Tech`, `100% Soluble`, `Organic Range`, `50+ Experts`).
4. **About Us & Animated Progress Rings** — Overlapping circular imagery, animated SVG progress rings (`100%` solubility, `14+ Yrs` legacy), and botanical leaf parallax accents.
5. **Core Solutions & Dark Features Band** — Curved-header solution cards (`Gel & WSF`, `Biostimulants`, `Crop Protection`, `Correctors & Adjuvants`) transitioning via a fresh produce border into the deep forest-green features showcase.
6. **Product Carousel & Category Filter** — Interactive filtering (`All Products`, `Gel & WSF Fertilizers`, `Biostimulants`, `Crop Protection`) featuring official Econs formulations (`ECO FULVAT LIGNOMOL`, `ECO DIAPTON`, `ECO DENSO CALMAG`, `ECO K-40 NEUTRO`, `ECO DENSO 18-17-18`, `ECO DENSO VERDE 28-11-14`, `ATTACK 24`, `BEENGA`, `BLACK BELL`, `ALBEDO`) with leaf navigation controls and *Know More / Quote* pre-fill.
7. **4-Step Protocol & Why Choose Econs + Leaf-Masked FAQ** — Split leaf-masked specialist portrait paired with a numbered `01.`–`05.` green-active FAQ accordion.
8. **Statistics, Gallery & Testimonials** — Count-up metrics (`14+`, `1,000+`, `10+`), lightbox-enabled gallery bento grid, and split testimonial slider with edge-mounted leaf controls.
9. **Wheat Divider, Contact Form & Footer** — Golden wheat stalk transition into the Ahmedabad office & Bavla factory contact section, followed by a dark-green textured footer with newsletter signup and a large subtle `ECONS` watermark.

## Motion & Accessibility
- **Bi-Directional Scroll Animations:** Elements smoothly reveal both when scrolling **down** and scrolling **up**.
- **Scroll-Linked Effects:** Continuous `requestAnimationFrame` parallax on botanical graphics and scroll-driven two-tone fill on section headings.
- **Custom Desktop Cursor:** Subtle green dot and trailing outer ring that expands over interactive controls (`pointer: fine`).
- **Reduced Motion Support:** Respects `@media (prefers-reduced-motion: reduce)`.

## Local Preview
Open `index.html` directly in a browser, or run a local HTTP server:

```bash
cd "/media/ee/E/Econs Crop Protection"
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
