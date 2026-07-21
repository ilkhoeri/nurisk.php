# NURISK Documentation Index

**Versi:** 2.0 | **Tanggal:** Juli 2024 | **Status:** Production Ready

---

## 📚 Panduan Lengkap Tersedia dalam 4 Format

Kami menyediakan manual lengkap sistem NURISK dalam berbagai format untuk kemudahan akses Anda:

### 1. **MANUAL_BOOK.md** (Markdown)
- **Format:** Markdown (teks terstruktur)
- **Ukuran:** 36 KB | 1.293 baris
- **Kegunaan:** 
  - Editing & version control (Git-friendly)
  - Integrasi dengan GitHub/GitLab
  - Dokumentasi teknis development team
- **Akses:** Langsung di repository atau text editor
- **Tools:** VS Code, Sublime Text, Obsidian, dsb

### 2. **MANUAL_BOOK.pdf** (PDF)
- **Format:** PDF (portable document format)
- **Ukuran:** 56 KB | Professional formatting
- **Kegunaan:**
  - Printing & physical distribution
  - Professional sharing & archives
  - Offline reading dengan consistent formatting
  - Email distribution
- **Akses:** Adobe Reader, browser, atau mobile PDF viewers
- **Features:**
  - Formatted dengan NURISK brand colors
  - Page numbers & professional layout
  - Print-optimized

### 3. **MANUAL_BOOK.html** (Web)
- **Format:** HTML5 (web-responsive)
- **Ukuran:** 48 KB | Responsive design
- **Kegunaan:**
  - Viewing di browser (online/offline)
  - Mobile-friendly reading
  - Quick navigation dengan TOC (Table of Contents auto-generated)
  - Smooth scrolling antar section
- **Akses:** Buka di browser manapun
- **Features:**
  - Responsive design (mobile, tablet, desktop)
  - Dark-mode compatible
  - Print-friendly
  - Automatic Table of Contents generator
  - Internal links & navigation

### 4. **MANUAL_BOOK.txt** (Plain Text)
- **Format:** Plain text UTF-8
- **Ukuran:** 36 KB
- **Kegunaan:**
  - Universal compatibility
  - Search di terminal/command line
  - Editing minimal formatting
  - Integration dengan tools CLI
- **Akses:** Text editor apapun, terminal

---

## 🎯 Rekomendasi Penggunaan

### Untuk Admin & Manajer
→ **Gunakan PDF** atau **HTML**
- Dapat di-share langsung
- Formatting profesional
- Mudah untuk presentation

### Untuk Tim Teknis & Developer
→ **Gunakan Markdown**
- Version control-friendly
- Git integration
- Mudah untuk documentation updates

### Untuk End Users & Field Staff
→ **Gunakan HTML** atau **PDF**
- Mobile-friendly (HTML)
- Print-friendly (PDF)
- Tidak memerlukan setup khusus

### Untuk Archival & Backup
→ **Semua format** (multi-format redundancy)
- PDF untuk long-term storage
- Markdown untuk Git history
- HTML untuk web access

---

## 📖 Konten Manual

Manual ini mencakup **18 bagian komprehensif**:

1. **Panduan Cepat** - Quick start untuk setiap role
2. **Konsep Dasar** - Fundamentals & terminology
3. **Login & Authentikasi** - Access control & security
4. **Dashboard** - Overview & monitoring
5. **Manajemen Pengguna** - User administration
6. **Operasi Bencana** - Disaster incident management
7. **Penilaian Dampak (Assessment)** - Impact evaluation workflow
8. **Manajemen Relawan** - Volunteer coordination
9. **Logistik & Inventory** - Supply chain management
10. **Tata Kelola Organisasi** - Organizational structure
11. **Data Master** - Master data management
12. **Integrasi Eksternal** - External integrations (Weather, GIS)
13. **Troubleshooting** - Common issues & solutions
14. **FAQ** - Frequently asked questions
15. **Keyboard Shortcuts** - Power user tips
16. **Contact & Support** - Support resources
17. **Version History** - Updates & changes
18. **Appendix** - Reference materials

**Total:** 1.293 baris, ~33 KB content

---

## 🔄 Regenerasi Manual

Jika Anda ingin mengupdate atau regenerasi manual, gunakan script automation:

### Generate PDF
```bash
npm run manual:pdf
# atau
node scripts/markdown-to-pdf.js
```

### Generate HTML
```bash
npm run manual:html
# atau
node scripts/markdown-to-html.js
```

### Generate Semua Format
```bash
npm run manual:build
# Generate Markdown → PDF + HTML
```

**Catatan:** Script akan otomatis membaca `MANUAL_BOOK.md` dan menghasilkan format lain.

---

## 📊 File Structure

```
/vercel/share/v0-project/
├── MANUAL_BOOK.md          # Source (Markdown)
├── MANUAL_BOOK.pdf         # Generated (PDF)
├── MANUAL_BOOK.html        # Generated (HTML, web-responsive)
├── MANUAL_BOOK.txt         # Generated (Plain text)
├── DOCUMENTATION.md        # This file
└── scripts/
    ├── markdown-to-pdf.js  # PDF generator script
    └── markdown-to-html.js # HTML generator script
```

---

## 🎨 Branding & Styling

Semua format konsisten dengan **NURISK Brand Guidelines**:

- **Primary Color:** Deep NU Green (#0F6B3C)
- **Accent Color:** Medium Green (#2D9B6F)
- **Typography:** Professional serif & sans-serif
- **Layout:** Consistent, readable structure
- **Responsive:** Mobile-friendly design

---

## ✨ Fitur Khusus

### PDF Version
- ✓ NURISK brand colors & styling
- ✓ Professional page layout
- ✓ Page numbers
- ✓ Print-optimized

### HTML Version
- ✓ Responsive design (mobile/tablet/desktop)
- ✓ Auto-generated Table of Contents
- ✓ Smooth navigation & internal links
- ✓ Print-friendly CSS
- ✓ Dark mode compatible

### Markdown Version
- ✓ Git version control
- ✓ GitHub/GitLab rendering
- ✓ Easy to edit & update
- ✓ Terminal-friendly

---

## 🚀 Distribusi & Sharing

### Rekomendasi Distribusi

**Untuk Internal Distribution:**
```bash
# Share PDF via email
email MANUAL_BOOK.pdf ke team

# Atau host HTML di web
cp MANUAL_BOOK.html /var/www/nurisk-manual.html
```

**Untuk Public Distribution:**
```bash
# Upload ke website
scp MANUAL_BOOK.html user@server:/public/docs/

# Atau dalam package
zip nurisk-docs.zip MANUAL_BOOK.{pdf,html,md,txt}
```

**Untuk GitHub:**
```bash
# Markdown automatically rendered
git add MANUAL_BOOK.md
git commit -m "docs: Update manual book v2.0"
git push
```

---

## 📝 Update & Maintenance

### Untuk Update Manual

1. **Edit** `MANUAL_BOOK.md` dengan konten terbaru
2. **Run** script regenerasi:
   ```bash
   npm run manual:build
   ```
3. **Commit** semua file:
   ```bash
   git add MANUAL_BOOK.*
   git commit -m "docs: Update manual - [description]"
   ```

### Versioning

Setiap update harus mencakup:
- Version number (e.g., v2.0 → v2.1)
- Update date
- Changelog entry

---

## 🔍 Search & Navigation

### Dalam PDF
- Gunakan Ctrl+F untuk search
- Bookmarks untuk quick navigation

### Dalam HTML
- Browser Ctrl+F untuk search
- Auto-generated TOC untuk quick navigation
- Internal links untuk cross-referencing

### Dalam Markdown
- Editor search (Ctrl+F)
- GitHub search
- Terminal grep: `grep -n "keyword" MANUAL_BOOK.md`

---

## 📞 Support & Contact

Untuk pertanyaan atau update manual:

- **Email:** support@nurisk.local
- **Issue Tracker:** GitHub Issues
- **Documentation:** NURISK Help Center
- **Feedback:** feedback@lpbi-nu-jateng.org

---

## 📄 License & Usage

**NURISK Manual Book**
- Version: 2.0
- Created: Juli 2024
- Organization: LPBI NU Jawa Tengah
- Status: Production Ready
- License: Proprietary (Internal Use Only)

---

## ✅ Checklist Distribusi

Sebelum mendistribusikan manual:

- [ ] Verifikasi konten akurat & updated
- [ ] Check formatting konsisten di semua format
- [ ] Test PDF printing
- [ ] Test HTML responsiveness
- [ ] Verify links bekerja
- [ ] Update version number
- [ ] Commit ke repository
- [ ] Create release/tag
- [ ] Distribute ke stakeholders

---

**Selesai!** Manual NURISK siap untuk digunakan dalam berbagai format. 🎉

Untuk pertanyaan atau masalah, silakan hubungi tim dokumentasi.
