# 📄 Seng Menghour - Frontend Developer Portfolio

A modern, fully responsive portfolio website with clean code structure, Tailwind CSS styling, and vanilla JavaScript interactivity.

## 📁 Project Structure

```
Personal Portfolio/
├── index.html                 # Main HTML file
├── js/
│   └── script.js             # All JavaScript features
├── assets/
│   ├── images/               # Profile & project images
│   └── icons/                # Optional SVG icons
└── README.md                 # This file
```

---

## 🎨 Features Implemented

### ✅ HTML Structure (index.html)

- **Tailwind CSS CDN** - All styling via utility classes
- **7 Sections Built:**
  1. Navbar (sticky with mobile menu)
  2. Hero (full screen height)
  3. About (bio, stats, CV button)
  4. Skills (progress bars, tags)
  5. Projects (3 cards with demo/GitHub links)
  6. Contact (form & social links)
  7. Footer (links, copyright, back-to-top)

### ✅ JavaScript Features (js/script.js)

1. **Dark/Light Mode**
   - Toggle button in navbar
   - Saves preference to localStorage
   - Respects system preference on first visit

2. **Mobile Menu**
   - Hamburger menu on mobile
   - Smooth toggle animation
   - Auto-closes when link clicked

3. **Smooth Scrolling**
   - All anchor links scroll smoothly
   - scrollIntoView with smooth behavior

4. **Active Navigation Link**
   - Highlights current section while scrolling
   - Updates on scroll and click events
   - Blue underline indicator

5. **Typing Animation**
   - Hero section subtitle effect
   - Auto-repeats with delay
   - Smooth character-by-character typing

6. **Form Validation**
   - Real-time validation on blur
   - Checks: Name (2+ chars), Email (valid format), Message (10+ chars)
   - Error messages displayed inline
   - Success alert on submission

7. **Scroll Fade Animation**
   - Elements fade in as they enter viewport
   - Uses Intersection Observer API
   - Staggered animation delays

### ✅ Design (Tailwind CSS)

- **Responsive**: Mobile-first approach
- **Colors**: Blue primary (#3b82f6), with accent colors
- **Typography**: Clean, readable fonts
- **Spacing**: Consistent padding/margins
- **Effects**:
  - Shadows on cards & buttons
  - Rounded corners everywhere
  - Hover effects on interactive elements
  - Smooth transitions (0.3s - 0.6s)

---

## 🚀 Getting Started

### 1. Open in Browser

Simply open `index.html` in your web browser.

```bash
# On Mac
open index.html

# On Windows
start index.html

# Or just drag and drop into browser
```

### 2. Customize Content

Edit `index.html` to update:

- **Name & Title**: Change "John Doe" and subtitle
- **Bio**: Update about section text
- **Projects**: Edit project titles, descriptions, and links
- **Contact**: Update email and social links
- **Skills**: Modify skill percentages

### 3. Add Images

Place images in `assets/images/`:

- Update image src paths in HTML
- Recommended: 500x500px for profile, 800x600px for projects

### 4. Deploy

Upload all files to your hosting:

- GitHub Pages
- Netlify
- Vercel
- Any web hosting service

---

## 📝 File Responsibilities

### index.html

- All HTML sections
- Tailwind CSS CDN link
- Inline custom animations (in `<style>` tag)
- External JS import: `<script src="js/script.js"></script>`

### js/script.js

**Seven main features:**

1. Dark Mode Toggle (localStorage)
2. Mobile Menu Toggle
3. Scroll Fade Animation (Intersection Observer)
4. Smooth Scrolling & Active Nav Link
5. Typing Animation (Hero)
6. Form Validation (Real-time & on submit)
7. Error Handling & Display

### assets/

- `images/` → Profile photo + project screenshots
- `icons/` → Optional custom SVGs

---

## 🎯 Sections Breakdown

### 1️⃣ Navbar

- Sticky positioning
- Logo (JD) on left
- Navigation links (hidden on mobile)
- Dark mode toggle
- Mobile hamburger menu

### 2️⃣ Hero Section

- Full screen height
- Profile image
- Name + Typing animation
- Short intro text
- CTA buttons (Hire Me, View Projects)
- Scroll down indicator

### 3️⃣ About Section

- Bio paragraphs
- Contact details (email, location, experience)
- Download CV button
- 4 Stats cards (Projects, Clients, Years, Satisfaction)

### 4️⃣ Skills Section

- 6 Skill progress bars
- Skill tags (Git, Webpack, etc.)
- Scroll fade animations with delays

### 5️⃣ Projects Section

- 3 Project cards (E-commerce, Todo, Weather)
- Project gradient backgrounds
- Tech stack badges
- Live Demo & GitHub buttons
- Hover animation (lift effect)

### 6️⃣ Contact Section

- Contact information (email, location, response time)
- Social media links (GitHub, LinkedIn, Twitter)
- Contact form (Name, Email, Message)
- Form validation with error messages

### 7️⃣ Footer

- Copyright info
- Navigation links
- Social icons
- Back to top button

---

## 🔧 Customization Guide

### Change Colors

In `index.html`, replace Tailwind color classes:

```html
<!-- Blue → Purple -->
<button class="bg-purple-600 hover:bg-purple-700">Button</button>
```

### Modify Animations

In `<style>` section of `index.html`:

```css
@keyframes typing {
  /* Change duration from 4s to your preference */
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
}
```

### Add More Sections

1. Duplicate a section HTML
2. Give it a unique `id` (e.g., `id="blog"`)
3. Add link to navbar
4. Add to mobile menu
5. Update scroll detection in `js/script.js`

---

## 💡 JavaScript Highlights

### Dark Mode (with localStorage)

```javascript
localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
```

### Active Navigation (on scroll)

```javascript
if (scrollY >= sectionTop - 200) {
  link.classList.add("active");
}
```

### Form Validation

```javascript
if (!emailRegex.test(email)) {
  showError("email", "Invalid email");
}
```

### Intersection Observer (for animations)

```javascript
const observer = new IntersectionObserver(callback, options);
element.Observe(element);
```

---

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (md breakpoint)
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

All elements use Tailwind's responsive classes:

```html
<!-- Hidden on mobile, visible on md+ -->
<div class="hidden md:flex"></div>
```

---

## 🎨 Color Palette

| Purpose | Color      | Tailwind Class           |
| ------- | ---------- | ------------------------ |
| Primary | Blue       | `#3b82f6` (`blue-600`)   |
| Light   | Light Blue | `#eff6ff` (`blue-50`)    |
| Dark    | Dark Gray  | `#111827` (`gray-900`)   |
| Accent  | Purple     | `#a855f7` (`purple-600`) |
| Success | Green      | `#16a34a` (`green-600`)  |
| Warning | Orange     | `#ea580c` (`orange-600`) |

---

## 📊 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🚀 Performance Tips

1. **Optimize Images**
   - Use WebP format where possible
   - Compress to < 200KB per image

2. **Lazy Loading**
   - Images load only when scrolled into view

3. **Caching**
   - Dark mode preference stored in localStorage
   - Reduces API calls

4. **Minification**
   - CSS is inline in HTML
   - JavaScript is not minified (for readability)

---

## 📞 Quick Links

- Update Email: Search `john@example.com` in `index.html`
- Update Social Links: Search social media sections in footer
- Add Projects: Duplicate a project card and modify
- Change Skills: Edit progress bar percentages

---

## ✍️ Notes

- All JavaScript is vanilla (no frameworks)
- Tailwind CSS is via CDN (no build process needed)
- Simple file structure for easy maintenance
- Mobile-first responsive design
- Accessibility considered (semantic HTML)

---

**Ready to deploy! Just customize the content and add your images.** 🎉
