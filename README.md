# BBAHub - One-Day-Before Exam Notes Platform

A clean, fast, mobile-first educational website for OU BBA students focused on one-day-before exam preparation.

**Built with:** HTML, Tailwind CSS (CDN), Vanilla JavaScript

---

## 📁 Project Structure

```
bbahub/
├── index.html                 # Home page
├── subjects.html              # Subject list page
├── english.html               # English subject page
├── sanskrit.html              # Sanskrit subject page
├── SUBJECT_TEMPLATE.html      # Template for new subjects
├── assets/
│   └── js/
│       └── app.js             # Shared JavaScript utilities
└── README.md                  # This file
```

---

## 🚀 Getting Started

### Prerequisites
- No installation required. Just open `index.html` in any modern web browser.

### Running Locally
```bash
# Option 1: Using Python (3.x)
python -m http.server 8000

# Option 2: Using Node.js (with http-server package)
npx http-server

# Option 3: Use any local server
# Then open: http://localhost:8000
```

**Note:** Tailwind CSS is loaded via CDN, so you need an internet connection.

---

## 📄 Page Overview

### 1. Home Page (`index.html`)
- Hero section with BBAHub title and subtitle
- Important notice about 9-10 PM note upload timing
- "How It Works" section explaining the 3-step process
- Call-to-action buttons

### 2. Subject List (`subjects.html`)
- Grid of available subjects (English, Sanskrit)
- Placeholder cards for future subjects (Management, Accounting, Economics)
- Status badges showing resource availability

### 3. Subject Pages (`english.html`, `sanskrit.html`)
- Subject header with tagline
- Exam timing notice
- Early resources section (Syllabus, Paper Pattern, References, Basic Notes)
- One-day-before exam notes section
- Update log for transparency

---

## 🔧 How to Add New Subjects

### Step 1: Create a New Subject File
Copy `SUBJECT_TEMPLATE.html` and rename it (e.g., `management.html`)

### Step 2: Update the Template
Replace all instances of:
- `[SUBJECT NAME]` → Your subject name (e.g., "Management")
- `[subject]` → Lowercase subject identifier (e.g., "management")
- PDF URLs with actual links

### Step 3: Add to Subjects List
In `subjects.html`, add a new card to the grid:

```html
<a href="management.html" class="group">
    <div class="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-blue-500 hover:shadow-lg transition">
        <h2 class="text-2xl font-semibold text-gray-900 mb-4 group-hover:text-blue-600">Management</h2>
        <div class="space-y-3">
            <span class="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
                ✓ Resources Available
            </span>
            <p class="text-gray-600 text-sm">
                Syllabus, paper pattern, notes, and reference materials available.
            </p>
        </div>
    </div>
</a>
```

### Step 4: Update Subject Database (Optional)
In `assets/js/app.js`, add to `subjectDatabase`:

```javascript
management: {
    name: "Management",
    hasOneDayNotes: false,
    notesUrl: "https://example.com/management-one-day-notes.pdf"
}
```

---

## 🔗 How to Add/Update PDF Links

### For Early Resources
In any subject page, find the resource card and update the `href`:

```html
<a href="https://your-actual-pdf-url.pdf" target="_blank">
    Download
</a>
```

### For One-Day-Before Notes
When notes are ready, in the subject page:

1. Update the PDF URL in the download button
2. Change `hasOneDayNotes: false` to `hasOneDayNotes: true` in the inline script
3. Or update in `assets/js/app.js` subjectDatabase

---

## ✏️ How to Update the Update Log

In each subject page, find the "Update Log" section and add entries at the top (newest first):

```html
<p class="text-gray-700">
    <span class="font-semibold text-gray-900">Action description</span> – HH:MM AM/PM
</p>
```

Example:
```html
<p class="text-gray-700">
    <span class="font-semibold text-gray-900">One-Day-Before Notes uploaded</span> – 9:35 PM
</p>
```

---

## 🎨 Design & Styling

- **Tailwind CSS**: All styling via Tailwind utility classes
- **Colors**: Blue theme (primary), with green for success states, yellow for warnings
- **Mobile-first**: Responsive design for all screen sizes
- **Typography**: Clean, readable fonts with proper hierarchy

### Key Classes Used:
- `max-w-*` for content width constraints
- `px-*` and `py-*` for responsive padding
- `grid` with `sm:` breakpoints for responsive layouts
- `hover:` states for interactivity
- `transition` for smooth hover effects

---

## 🔐 Two-Phase System Explained

### Phase 1: Early Resources (Days Before)
- Syllabus/Portion
- Paper Pattern
- Reference Materials
- Basic Notes
- **Status:** Always visible

### Phase 2: One-Day-Before Exam Notes (9-10 PM)
- Highly simplified, exam-focused content
- Last-minute revision material
- **Status:** Hidden until manually enabled

---

## 📱 Mobile Optimization

- Full viewport meta tag for mobile devices
- Responsive typography (`text-sm`, `sm:text-lg`, etc.)
- Responsive grid layouts (`grid-cols-1`, `sm:grid-cols-2`, etc.)
- Touch-friendly button sizes
- Proper spacing for all screen sizes

---

## 🚫 What's NOT Included

- No backend/server
- No user authentication
- No payment processing
- No database
- No animations beyond basic CSS transitions
- No external JavaScript frameworks

Everything is static HTML with minimal JavaScript for UI interactions.

---

## 💡 Tips for Maintenance

1. **Keep PDF URLs updated**: Replace placeholder URLs with actual file links
2. **Update timestamps**: Change times in Update Log to match actual uploads
3. **Enable notes systematically**: Only set `hasOneDayNotes: true` when notes are actually ready
4. **Use consistent naming**: Follow the existing file naming convention for new subjects
5. **Test responsiveness**: Open pages on mobile devices to verify layout

---

## 📋 Checklist for Launching

- [ ] Replace all `https://example.com` URLs with actual PDF links
- [ ] Update subject list with all relevant subjects
- [ ] Fill in Update Log with actual timestamps
- [ ] Test all download links work
- [ ] Test on mobile devices
- [ ] Verify all subject pages are linked correctly
- [ ] Update this README with deployment URL

---

## 🔄 Workflow for Exam Night

**9:00 PM - Notes Preparation**
1. Finalize one-day-before notes PDF
2. Upload to hosting service
3. Copy PDF URL

**9:30 PM - Deployment**
1. Update `hasOneDayNotes: true` in subject page
2. Update PDF URL in download button
3. Add entry to Update Log with exact time
4. Reload/refresh page to verify

**10:00 PM - Verification**
1. Test download link works
2. Verify notes appear correctly
3. Check on mobile device

---

## 📞 Support

For issues or questions, refer to:
- Inline comments in HTML files (marked with `<!-- COMMENT: ... -->`)
- This README file
- Code comments in `assets/js/app.js`

---

## 📄 License

Educational resource for OU BBA students. Free to use.

---

**Last Updated:** January 2026
**Version:** 1.0
