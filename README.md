# Meru International School Website

Multi-page responsive school website for **Meru International School** (Hyderabad campuses: Miyapur, Kondapur, and Banjara Hills), featuring academic program carousels, branch showcases, parent testimonials, news feed, and an interactive Google Maps campus locator.

**Live Demo:** https://y-satishreddy.github.io/meru-schools-website/

## Screenshots

### Desktop Hero
![Desktop Hero](screenshots/desktop-hero.png)

### Desktop Overview
![Desktop Overview](screenshots/desktop-overview.png)

### Mobile View
![Mobile View](screenshots/mobile-view.png)

## Pages & Key Features

- **`index.html` (Home Page):**
  - Top contact & utility strip (`+91 8101 700 700`, `info@meruinternationalschool.com`, Campus Locator, Book a Visit, Parent Portal, social links) paired with a scroll-aware sticky navbar and slide-out mobile menu (`assets/index.js`)
  - Full-width hero banner (*"Inspiring Future Leaders Through Excellence In Education"*) with Admissions CTA
  - School impact metrics (`4000+`, `500+`, `350K+`, `600+`)
  - **Academics & Programs** Swiper carousel covering Early Years, Primary, Preparatory, Middle School, and Secondary stages
  - **Our Branches** showcase, **Parents Testimonials** Swiper slider, **News Feed**, and **Our Affiliates** logo grid
  - **Find a Campus Near You:** Interactive branch selector (`Miyapur`, `Kondapur`, `Banjara Hills`) dynamically updating embedded Google Maps, campus address, directions link, and nearby landmarks with distances
  - Integrated Kenyt.AI live chat widget (`bot-loader.js`)
- **`about.html` (About Us):**
  - Hero banner, *The Group* overview, *Vision & Mission*, leadership/curriculum philosophy, and *Circle Time* showcase, plus shared campus locator and footer

## Tech Stack & Libraries

- **HTML5 & CSS3** (`assets/style.css`)
- **Tailwind CSS** (Play CDN)
- **Swiper v11** (CDN for Academics & Testimonials carousels)
- **AOS (Animate On Scroll) v2.3.4** (CDN)
- **Font Awesome v6.7.2** (CDN)
- **Adobe Typekit** (`jor1koc.css`)
- **Kenyt.AI Chatbot Widget** (`bot-loader.js`)
- **Vanilla JavaScript** (`assets/index.js`)

## Project Structure

```text
meru-schools-website/
├── index.html
├── about.html
├── assets/
│   ├── index.js
│   ├── style.css
│   └── images/
│       ├── banner.jpg
│       ├── favicon.png
│       ├── logo.png
│       ├── about/
│       ├── home/
│       └── home-strip-icons/
├── screenshots/
│   ├── desktop-hero.png
│   ├── desktop-overview.png
│   └── mobile-view.png
└── README.md
```

## Local Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/y-satishreddy/meru-schools-website.git
   cd meru-schools-website
   ```
2. Serve the root directory with any static HTTP server:
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser.
