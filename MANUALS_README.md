# 📚 NURISK Manual Book - Complete Documentation Package

Selamat! Anda sekarang memiliki **dokumentasi lengkap NURISK** dalam **4 format berbeda**.

---

## 🎯 Quick Links

| Format | File | Ukuran | Gunakan untuk |
|--------|------|--------|---------------|
| 📄 **PDF** | `MANUAL_BOOK.pdf` | 56 KB | Printing, professional sharing, archival |
| 🌐 **HTML** | `MANUAL_BOOK.html` | 48 KB | Mobile reading, online access, web hosting |
| 📝 **Markdown** | `MANUAL_BOOK.md` | 36 KB | Git version control, GitHub docs |
| 📋 **Text** | `MANUAL_BOOK.txt` | 36 KB | Terminal access, universal compatibility |

---

## 🚀 Quick Start

### Untuk Membaca Manual

**Di Browser (Best Experience):**
```bash
# Buka file HTML di browser
open MANUAL_BOOK.html           # macOS
xdg-open MANUAL_BOOK.html       # Linux
start MANUAL_BOOK.html          # Windows
```

**PDF Version:**
```bash
# Buka PDF reader
open MANUAL_BOOK.pdf            # macOS
xdg-open MANUAL_BOOK.pdf        # Linux
start MANUAL_BOOK.pdf           # Windows
```

**Command Line:**
```bash
# Baca di terminal
cat MANUAL_BOOK.txt | less      # With pagination
grep "keyword" MANUAL_BOOK.txt  # Search specific topic
```

### Untuk Update Manual

```bash
# Edit source file
nano MANUAL_BOOK.md             # Edit content

# Regenerasi semua format
npm run manual:build            # Generate PDF + HTML

# Atau regenerasi individually
npm run manual:pdf              # Only PDF
npm run manual:html             # Only HTML

# Verify hasil
ls -lh MANUAL_BOOK.*
```

---

## 📖 Konten Manual

Manual ini mencakup **18 bagian komprehensif** dengan **1.293 baris** dokumentasi:

### 1. Getting Started
- ✅ Panduan Cepat (quick start untuk setiap role)
- ✅ Konsep Dasar sistem
- ✅ Terminology & definitions

### 2. Access & Authentication
- ✅ Login & password management
- ✅ Two-factor authentication
- ✅ Session security
- ✅ Permission levels

### 3. Dashboard & Monitoring
- ✅ Overview dashboard
- ✅ Command center
- ✅ Real-time metrics
- ✅ Alerts & notifications

### 4. Core Features
- ✅ **Operasi Bencana** - Create & manage incidents
- ✅ **Assessment** - 7-step impact evaluation
- ✅ **Relawan** - Volunteer management & coordination
- ✅ **Logistik** - Supply chain & inventory
- ✅ **Governance** - Organizational structure & delegation

### 5. Administration
- ✅ User management
- ✅ Role & permissions
- ✅ Master data configuration
- ✅ System settings

### 6. Integration & Advanced
- ✅ Weather data integration (BMKG)
- ✅ GIS/Map integration
- ✅ External API connections
- ✅ Media processing & uploads

### 7. Support & Reference
- ✅ Troubleshooting guide
- ✅ FAQ (Frequently Asked Questions)
- ✅ Keyboard shortcuts
- ✅ Contact & support
- ✅ Version history

---

## 💻 System Requirements

### Untuk Membaca Manual

**PDF Version:**
- Adobe Reader, Chrome, Firefox, Safari
- Ukuran file: 56 KB
- Tidak memerlukan internet

**HTML Version:**
- Any modern browser (Chrome, Firefox, Safari, Edge)
- Ukuran file: 48 KB
- Works offline

**Text Version:**
- Any text editor
- Terminal/command line
- Ukuran file: 36 KB

---

## 📊 File Structure

```
/vercel/share/v0-project/
├── MANUALS_README.md           ← You are here
├── MANUAL_BOOK.md              ← Source (Markdown)
├── MANUAL_BOOK.pdf             ← Generated (PDF)
├── MANUAL_BOOK.html            ← Generated (Web)
├── MANUAL_BOOK.txt             ← Generated (Plain text)
├── DOCUMENTATION.md            ← Extended documentation
├── MANUAL_SUMMARY.txt          ← Quick reference
├── scripts/
│   ├── markdown-to-pdf.js      ← PDF generator
│   └── markdown-to-html.js     ← HTML generator
└── package.json                ← npm scripts
```

---

## 🎨 Design & Branding

Semua format konsisten dengan **NURISK Brand Guidelines**:

- **Primary Color:** Deep NU Green (#0F6B3C)
- **Accent Color:** Medium Green (#2D9B6F)
- **Typography:** Professional & readable
- **Responsive:** Mobile-friendly design (HTML)
- **Print-friendly:** Optimized for printing (PDF)

---

## ✨ Features

### PDF Version
```
✓ Professional formatting with NURISK branding
✓ Page numbers & headers
✓ Optimized for printing (A4 size)
✓ High compatibility across PDF readers
✓ File size: 56 KB
```

### HTML Version
```
✓ Fully responsive (mobile, tablet, desktop)
✓ Auto-generated Table of Contents
✓ Smooth navigation & internal links
✓ Print-friendly CSS
✓ Dark mode compatible
✓ Works offline
✓ File size: 48 KB
```

### Markdown Version
```
✓ Git-friendly & version-controlled
✓ GitHub markdown rendering
✓ Easy to edit & update
✓ Terminal-searchable
✓ File size: 36 KB
```

### Text Version
```
✓ Universal compatibility
✓ Terminal searchable
✓ No formatting required
✓ File size: 36 KB
```

---

## 🔄 Workflow: Update Manual

### Step 1: Edit Source
```bash
# Open source file in your editor
nano MANUAL_BOOK.md
# or use VS Code, Sublime, etc.
```

### Step 2: Update Content
- Make your changes
- Update version number if needed
- Add to changelog

### Step 3: Regenerate All Formats
```bash
# Build all formats at once
npm run manual:build

# Output:
# ✓ PDF created successfully!
# ✓ HTML created successfully!
```

### Step 4: Verify Changes
```bash
# Check file sizes & timestamps
ls -lh MANUAL_BOOK.*

# Test HTML in browser
open MANUAL_BOOK.html

# Test PDF
open MANUAL_BOOK.pdf
```

### Step 5: Commit & Push
```bash
# Add to Git
git add MANUAL_BOOK.*
git add package.json

# Commit
git commit -m "docs: Update manual book - v2.0"

# Push
git push origin main
```

### Step 6: Distribute
```bash
# Email PDF
mail -s "NURISK Manual v2.0" team@email.com < MANUAL_BOOK.pdf

# Or copy HTML to web server
scp MANUAL_BOOK.html user@server:/var/www/docs/

# Or update GitHub release
# (attach MANUAL_BOOK.pdf to release)
```

---

## 📥 Distribution Methods

### Method 1: Email (Professional)
```bash
# Send PDF via email
mail -s "NURISK Manual Book v2.0" recipient@example.com < MANUAL_BOOK.pdf

# Or attach from your email client
# Attach: MANUAL_BOOK.pdf
```

### Method 2: Web Hosting (Online Access)
```bash
# Copy HTML to web server
scp MANUAL_BOOK.html user@server:/public/docs/nurisk-manual.html

# Users access via URL:
# https://your-domain.com/docs/nurisk-manual.html
```

### Method 3: GitHub (Version Control)
```bash
# Commit to repository
git add MANUAL_BOOK.md
git commit -m "docs: Add comprehensive manual book"
git push

# GitHub auto-renders Markdown
# https://github.com/ilkhoeri/nurisk.php/blob/main/MANUAL_BOOK.md
```

### Method 4: Mobile Sharing (PDF)
```bash
# Share PDF link via WhatsApp, Telegram, etc.
# Attach MANUAL_BOOK.pdf to message
# Works on any mobile device
```

### Method 5: Package Release (Archive)
```bash
# Create archive with all formats
zip nurisk-docs.zip MANUAL_BOOK.{pdf,html,md,txt} DOCUMENTATION.md

# Distribute nurisk-docs.zip
```

---

## 🎓 User Guides by Role

### Admin
→ **Start with:** "Manajemen Pengguna" section in manual
→ **Then read:** "Tata Kelola Organisasi" & "Data Master"
→ **Use format:** PDF (for reference) + HTML (for mobile)

### Koordinator Operasi
→ **Start with:** "Operasi Bencana" section
→ **Then read:** "Manajemen Relawan" & "Assessment"
→ **Use format:** HTML (mobile access during operations)

### Tim Assessment
→ **Start with:** "Penilaian Dampak (Assessment)" section
→ **Then read:** "Konsep Dasar" & "Troubleshooting"
→ **Use format:** PDF (printed for field work)

### Tim Logistik
→ **Start with:** "Logistik & Inventory" section
→ **Then read:** "Data Master" & "FAQ"
→ **Use format:** HTML + PDF (for inventory checks)

### Relawan
→ **Start with:** "Panduan Cepat" (Relawan section)
→ **Then read:** "Manajemen Relawan"
→ **Use format:** HTML (mobile-optimized)

---

## 🔧 Troubleshooting

### PDF won't open
```bash
# Check if file is valid
file MANUAL_BOOK.pdf

# Try regenerating
npm run manual:pdf

# Use browser instead of PDF reader
open MANUAL_BOOK.pdf -a "Google Chrome"
```

### HTML looks broken
```bash
# Clear browser cache
# Ctrl+Shift+Delete (Windows/Linux) or Cmd+Shift+Delete (Mac)

# Try different browser
open MANUAL_BOOK.html -a "Firefox"

# Check file integrity
wc -l MANUAL_BOOK.html
```

### Text search not working
```bash
# Make sure using correct search tool
grep -i "keyword" MANUAL_BOOK.txt

# Or search in other formats
grep -i "keyword" MANUAL_BOOK.md
```

### Scripts not running
```bash
# Verify Node.js is installed
node --version

# Check npm is installed
npm --version

# Install dependencies if needed
npm install

# Try running script directly
node scripts/markdown-to-pdf.js
```

---

## 📞 Support & Contact

### For Documentation Issues
- Email: `support@nurisk.local`
- GitHub Issues: Report bugs or suggestions
- Feedback: `feedback@lpbi-nu-jateng.org`

### For System Support
- Emergency Hotline: (see in system)
- Help Desk: support@lpbi-nu-jateng.org
- Documentation Team: docs@nurisk.local

---

## 📄 File Specifications

```
SOURCE FILE:
  Name: MANUAL_BOOK.md
  Format: CommonMark Markdown
  Encoding: UTF-8
  Lines: 1.293
  Size: 36 KB
  
GENERATED FILES:
  
  PDF:
    File: MANUAL_BOOK.pdf
    Format: PDF 1.3
    Size: 56 KB
    Font: Helvetica
    DPI: 72 (screen) / 300 (print)
  
  HTML:
    File: MANUAL_BOOK.html
    Format: HTML5
    Size: 48 KB
    Responsive: Yes
    Accessibility: WCAG AA
  
  Text:
    File: MANUAL_BOOK.txt
    Format: Plain Text
    Encoding: UTF-8
    Size: 36 KB
```

---

## ✅ Verification Checklist

Before distributing, verify:

- [ ] All 4 formats generated successfully
- [ ] PDF opens in reader without errors
- [ ] HTML displays correctly in browser
- [ ] Text file searchable in terminal
- [ ] Markdown renders on GitHub
- [ ] No missing sections or content
- [ ] Links work correctly (HTML)
- [ ] Print preview looks good (PDF)
- [ ] Mobile layout responsive (HTML)
- [ ] Version numbers are consistent

---

## 🎉 Ready to Use!

Dokumentasi NURISK Anda sekarang **lengkap, profesional, dan siap didistribusikan!**

### Next Steps:
1. ✅ Baca manual sesuai role Anda
2. ✅ Share dengan team Anda
3. ✅ Bagikan feedback atau update
4. ✅ Gunakan untuk onboarding user baru
5. ✅ Simpan backup di cloud storage

---

**Selamat menggunakan NURISK!** 🎯

Untuk pertanyaan lebih lanjut, silakan hubungi tim support NURISK.

---

*Generated: 21 Juli 2024*  
*Version: 2.0 | Production Ready*  
*All formats generated automatically from MANUAL_BOOK.md*
