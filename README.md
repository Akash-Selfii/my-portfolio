# 🧑‍💻 Akash — Portfolio Website

A premium, modern, interactive personal portfolio website built with pure HTML, CSS, and JavaScript. No frameworks, no build tools — just open `index.html` in your browser.

---

## 📁 Folder Structure

```
portfolio/
├── index.html                  ← Main portfolio page (open this in browser)
├── css/
│   └── style.css               ← All styles, theme variables, animations
├── js/
│   └── script.js               ← All interactivity, cursor, typing, scroll effects
├── images/
│   ├── profile-placeholder.svg ← Replace with profile.jpg (your actual photo)
│   ├── project-ecommerce.svg   ← Replace with actual project screenshot
│   ├── project-food.svg        ← Replace with Figma screenshot
│   └── project-romantic.svg    ← Replace with actual project screenshot
├── assets/
│   └── resume-placeholder.txt  ← Replace with your actual resume.pdf
└── README.md                   ← This file
```

---

## 🚀 How to Run

1. Download all files and keep the folder structure intact
2. Double-click `index.html` — it opens in your browser instantly
3. No server, no install, no dependencies needed

---

## ✏️ What to Customize

### 1. Personal Info
Open `index.html` and update:
- Your email in the contact section: `mailto:akash@email.com`
- LinkedIn URL: `https://linkedin.com/in/yourprofile`
- GitHub URL: `https://github.com/yourusername`
- Twitter URL (optional)

### 2. Profile Photo
- Add your photo as `images/profile.jpg`
- In `index.html`, find the avatar-img div and replace the emoji with:
  ```html
  <img src="images/profile.jpg" alt="Akash" />
  ```

### 3. Project Screenshots
- Take screenshots of your actual projects
- Save as `images/project-ecommerce.jpg`, `images/project-food.jpg`, `images/project-romantic.jpg`
- In `index.html`, replace the emoji in each `.project-thumb` with an `<img>` tag

### 4. Project Links
- Search for `href="#"` in the project section
- Replace with your actual GitHub repo URLs and deployed demo links

### 5. Resume
- Export your resume as PDF from Canva or Word
- Save as `assets/resume.pdf` (exact name!)
- The download button will work automatically

### 6. Certifications
- Replace the placeholder certification cards in `index.html`
- Add your real certification name, issuer, and year

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary | `#7c6aff` (violet) |
| Secondary | `#c084fc` (purple) |
| Accent | `#22d3ee` (cyan) |
| Background Dark | `#07070f` |
| Background Light | `#f5f4ff` |
| Font Display | Syne |
| Font Body | Outfit |
| Font Code | JetBrains Mono |

---

## ✨ Features

- [x] Dark / Light mode toggle (saved to localStorage)
- [x] Custom animated cursor
- [x] Typing hero animation
- [x] Scroll-reveal animations on all sections
- [x] Animated skill progress bars
- [x] Parallax hero orbs (mouse tracking)
- [x] Project card hover effects with overlay links
- [x] Animated counter numbers
- [x] Mobile-responsive hamburger nav
- [x] Contact form with success state
- [x] Glassmorphism card design
- [x] Noise texture overlay for premium feel
- [x] Smooth scroll navigation
- [x] Active nav link highlight on scroll

---

## 🌐 How to Deploy (Free)

### Option A — Netlify Drop (Easiest, 30 seconds)
1. Go to [netlify.com/drop](https://netlify.com/drop)
2. Drag your entire `portfolio/` folder onto the page
3. You get a live URL instantly like `https://random-name.netlify.app`
4. Optionally set a custom name

### Option B — GitHub Pages
1. Create a GitHub repository named `yourusername.github.io`
2. Upload all files to the repo
3. Your portfolio is live at `https://yourusername.github.io`

### Option C — Vercel
1. Push files to a GitHub repo
2. Connect to [vercel.com](https://vercel.com)
3. Auto-deploys on every push

---

## 💡 Tips to Impress Recruiters

1. **Add real project screenshots** — visuals matter more than anything
2. **Deploy it live** — a URL beats a zip file every time
3. **Link every project to GitHub** — shows you actually built it
4. **Add real certifications** — even 1 NPTEL cert makes a difference
5. **Keep your resume updated** and ensure the download button works
6. **Add your LinkedIn URL** — recruiters will check it immediately

---

Built with ❤️ by Akash · Tamil Nadu, India
