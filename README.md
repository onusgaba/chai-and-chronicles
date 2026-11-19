# Chai & Chronicles — "Every cup tells a story" ☕📖

A complete, production-ready, high-performance website for **Chai & Chronicles**, an authentic Indian storytelling book-cafe where single-estate chai meets living Indian culture, handwritten diaries, brass samovars, terracotta kulhads, and Mughal arches.

Built with pure **semantic HTML5**, modern **vanilla CSS3** (CSS Variables, Flexbox, CSS Grid, 3D Transforms), and **lightweight vanilla JavaScript** — completely free of heavy frameworks or external dependencies.

---

## 📁 Project Directory Structure

```text
/chai-and-chronicles
├── index.html              # Home page: 3D rotating kulhad hero, story teaser, 3D flip card carousel, testimonials
├── menu.html               # Full menu: 50+ items, instant live search, category tabs & veg/non-veg toggle
├── about.html              # Our Story: "Letters from the Chaiwallah", timeline, terroir sourcing, team
├── gallery.html            # Visual Gallery: responsive grid with interactive lightbox (arrows, swipe, esc)
├── contact.html            # Contact & reservations form, direct WhatsApp/call CTAs, Google Maps embed
├── sitemap.xml             # XML sitemap for search engine crawlers
├── robots.txt              # Search engine bot instructions
├── css/
│   ├── style.css           # Core theme variables, typography, layouts, components
│   ├── animations.css      # 3D transforms, keyframes, scroll reveals, reduced-motion queries
│   └── responsive.css      # Responsive media queries (mobile 360px, tablet 768px, desktop 1280px+)
├── js/
│   ├── main.js             # Sticky navbar, drawer, 3D parallax, carousel, lightbox, ambient sitar synth
│   └── menu.js             # Master menu database (all 50+ items) and dynamic filtering logic
└── assets/
    ├── icons/
    │   └── favicon.svg     # Handcrafted glowing terracotta kulhad icon
    └── images/             # 20+ bespoke SVG illustrations & placeholders (dishes, terroirs, team portraits)
```

---

## 🚀 How to Open and Preview the Website

### Option 1: Direct File Open
Simply double-click `index.html` or drag it into any web browser (Chrome, Edge, Safari, Firefox). All assets, styles, and scripts use clean relative paths (`./css/...`, `./assets/...`) and will work instantly.

### Option 2: Local Static Server (Recommended)
If you have Python or Node installed:

**Using Python:**
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

**Using VS Code Live Server:**
Right-click `index.html` and click **"Open with Live Server"**.

---

## 🛠️ How to Customize & Edit

### 1. Updating Menu Items, Prices, or Adding Dishes
Open [`js/menu.js`](./js/menu.js). All dishes are stored in the readable `MENU_DATABASE` array at the top of the file:
```javascript
{
  id: 'bev-1',
  name: 'Masala Chai',
  category: 'beverages', // 'beverages', 'snacks', 'mains', 'desserts'
  isVeg: true,           // true = green veg indicator, false = maroon non-veg indicator
  price: 49,             // Price in Indian Rupees (₹)
  tag: 'Bestseller',     // e.g. 'Bestseller', 'Chef\'s Special', 'Monsoon Favorite'
  description: 'Brewed with crushed ginger, green cardamom, cloves...'
}
```
Edit any price or description, save the file, and refresh your browser. The menu page updates instantly!

---

### 2. Updating Contact Information & Social Links
Open [`js/main.js`](./js/main.js). The business details are configured in `CAFE_CONFIG`:
```javascript
const CAFE_CONFIG = {
  phone: "+91 98765 43210",
  phoneRaw: "+919876543210",
  whatsappNumber: "919876543210", // Your 10-digit number with country code (91)
  email: "hello@chaiandchronicles.com",
  address: "Plot 42, Heritage Lane, Near Old City Gate, Pune, Maharashtra 411001",
  hours: "Monday – Sunday: 8:00 AM – 11:00 PM",
  socials: {
    instagram: "https://instagram.com/yourhandle",
    facebook: "https://facebook.com/yourhandle",
    youtube: "https://youtube.com/@yourhandle",
    x: "https://x.com/yourhandle"
  },
  delivery: {
    zomato: "https://www.zomato.com/yourrestaurant",
    swiggy: "https://www.swiggy.com/yourrestaurant"
  }
};
```
Also update the footer links and schema in the HTML files (`index.html`, `menu.html`, `about.html`, `gallery.html`, `contact.html`).

---

### 3. Setting Up the Contact & Reservation Form Endpoint
In [`contact.html`](./contact.html), look for the form tag around line 125:
```html
<form id="cafe-reservation-form" action="mailto:hello@chaiandchronicles.com" method="POST">
```
To receive reservations directly in your inbox:
1. Create a free account at [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/).
2. Replace the action URL with your unique form endpoint:
   ```html
   <form id="cafe-reservation-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
*Note: Even without a backend, the form automatically drafts an instant confirmation for the guest with a 1-click WhatsApp message to your cafe number!*

---

### 4. Updating "Today's Special" Announcement Bar
At the top of each HTML page, look for the banner:
```html
<aside class="top-ticker-banner">
  <span class="top-ticker-badge">Today's Special</span>
  <span class="top-ticker-text">
    Monsoon Kesar Badam Chai + hot Onion Pakoras • <strong>Combo at ₹129</strong>
  </span>
</aside>
```
You can edit the special dish in a single line.

---

### 5. Swapping Images with Real Cafe Photos
All images reside in [`assets/images/`](./assets/images/).
To replace an illustrated placeholder with a real photograph:
1. Save your photograph (JPG, WebP, or PNG) into `assets/images/`.
2. Update the `src` attribute in the respective HTML or JS file:
   - Hero cup: `src="./assets/images/my-real-chai.jpg"`
   - Dish photos in signature carousel or gallery: update the `<img>` src tags.

---

### 6. Adjusting Brand Colors and Typography
Open [`css/style.css`](./css/style.css) at `:root`:
```css
:root {
  --color-chai-dark: #3A1E11;
  --color-chai: #5A3A22;
  --color-saffron: #F4A300;
  --color-marigold: #FF8C1A;
  --color-parchment: #FBF3E4;
  --color-maroon: #7A1F2B;
  --color-peacock: #1F6F5C;
  --color-brass: #D4AF37;
}
```
Any color changed here cascades through all pages, buttons, badges, and card borders.

---

## 🌐 Free Deployment Guide

### Option A: Deploy on Netlify (Drag & Drop — 1 Minute)
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop the `AI cafe website chai and chronicles` project folder into the upload box.
3. Your site is live instantly with an SSL certificate and custom domain options.

### Option B: Deploy on GitHub Pages
1. Push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Chai & Chronicles website"
   git remote add origin https://github.com/YOUR_USERNAME/chai-and-chronicles.git
   git branch -M main
   git push -u origin main
   ```
2. In your GitHub repository, go to **Settings &rarr; Pages**.
3. Under **Branch**, select `main` and root `/`, then click **Save**.
4. Your site will be published at `https://YOUR_USERNAME.github.io/chai-and-chronicles/`.

---

## 📋 Business Placeholders Checklist
Before taking the site live publicly, remember to update:
- [ ] Cafe Phone Number (`+91 98765 43210` in `CAFE_CONFIG` & `contact.html`)
- [ ] WhatsApp Number (`919876543210` in `CAFE_CONFIG`)
- [ ] Official Email Address (`hello@chaiandchronicles.com`)
- [ ] Real Cafe Street Address & Pincode
- [ ] Google Maps iframe embed URL in `contact.html`
- [ ] Zomato & Swiggy restaurant profile URLs
- [ ] Social Media Handles (Instagram, Facebook, YouTube, X)
- [ ] Google Reviews link
- [ ] Real photos of the cafe interior, dishes, and team members

---

*Handcrafted with reverence for Indian heritage, literature, and the timeless art of the chai adda.* 🫖✨
