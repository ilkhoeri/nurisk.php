# NURISK Manual Book
## Sistem Manajemen Bencana LPBI NU Jawa Tengah

**Versi:** 2.0 | **Terakhir diperbarui:** Juli 2024 | **Status:** Production Ready

---

## DAFTAR ISI
1. [Panduan Cepat](#panduan-cepat)
2. [Konsep Dasar](#konsep-dasar)
3. [Login & Authentikasi](#login--authentikasi)
4. [Dashboard](#dashboard)
5. [Manajemen Pengguna](#manajemen-pengguna)
6. [Operasi Bencana](#operasi-bencana)
7. [Penilaian Dampak (Assessment)](#penilaian-dampak-assessment)
8. [Manajemen Relawan](#manajemen-relawan)
9. [Logistik & Inventory](#logistik--inventory)
10. [Tata Kelola Organisasi](#tata-kelola-organisasi)
11. [Data Master](#data-master)
12. [Integrasi Eksternal](#integrasi-eksternal)
13. [Troubleshooting](#troubleshooting)
14. [FAQ](#faq)

---

## PANDUAN CEPAT

### Untuk Admin
```
1. Login ke dashboard
2. Buka menu "Admin" > "Pengguna"
3. Buat akun baru atau atur permission
4. Konfigurasi master data di "Master Data"
```

### Untuk Koordinator Operasi
```
1. Login & lihat dashboard incident
2. Klik "Buat Insiden Baru" untuk incident terbaru
3. Assign relawan atau tim respons
4. Monitor progress di "Operasi" > "Tracking"
```

### Untuk Tim Penilaian
```
1. Buka "Assessment" > "Penilaian Baru"
2. Pilih insiden yang akan dinilai
3. Isi form dampak (manusia, infrastruktur, lingkungan)
4. Submit untuk approval
```

### Untuk Pengelola Logistik
```
1. Buka "Logistik" > "Inventory"
2. Monitor stok di berbagai gudang
3. Buat permintaan logistik untuk insiden
4. Track mutasi stok dalam "History Mutasi"
```

---

## KONSEP DASAR

### Hirarki Organisasi
```
Ketua Umum LPBI NU Jawa Tengah
    ├── Wakil Ketua
    ├── Kepala Bidang Operasi
    │   ├── Koordinator Wilayah (Kabupaten)
    │   └── Koordinator Lapangan
    ├── Kepala Bidang Logistik
    └── Kepala Bidang Kemitraan
```

### Jenis Pengguna (Roles)

| Role | Akses | Tanggung Jawab |
|------|-------|----------------|
| **Admin** | Semua fitur | Manajemen sistem, config, user |
| **Kepemimpinan** | Dashboard, laporan | Oversight, approval keputusan |
| **Koordinator Operasi** | Operasi, assignment | Koordinasi respons, monitoring |
| **Assessor** | Assessment, operasi | Penilaian dampak lapangan |
| **Relawan** | Task, profil | Eksekusi tugas lapangan |
| **Logistik** | Inventory, mutasi | Manajemen aset dan supply |
| **Public** | Dashboard publik | Melihat info publik bencana |

### Wilayah Administratif
- **38 Kabupaten** di Jawa Tengah
- Masing-masing dibagi menjadi Kecamatan → Desa
- Setiap lokasi incident terikat pada koordinat geografis

### Status Incident

```
DRAFT → REGISTERED → VALIDATED → IN_PROGRESS → MONITORING → RESOLVED → CLOSED
  ↑         ↑            ↑           ↑             ↑           ↑         ↑
Dibuat  Diterima    Verifikasi  Operasi      Fase Lanjut  Selesai   Archived
                    lapangan    dimulai      monitoring
```

---

## LOGIN & AUTHENTIKASI

### Akses Sistem
1. **URL:** `https://nurisk.lpbi-nu.or.id` (production)
2. **Klik:** "Login" di halaman awal
3. **Masukkan:** Email dan password

### Keamanan Password
- Minimum 8 karakter
- Ganti password setiap 90 hari
- Jangan gunakan password yang sama dengan aplikasi lain
- Jika lupa: Klik "Lupa Password" → verifikasi email

### Autentikasi Dua Faktor (Opsional)
1. Buka "Pengaturan Akun" > "Keamanan"
2. Aktifkan "Two-Factor Authentication"
3. Scan QR code dengan aplikasi authenticator (Google Authenticator, Authy)
4. Setiap login akan meminta kode 6 digit

### Sesi & Logout
- Sesi berlaku **30 hari** tanpa activity
- Auto-logout jika login dari device lain
- Logout: Klik avatar > "Logout"

---

## DASHBOARD

### Dashboard Operasi (Home)
**Tampilan:** Real-time incident overview

**Widget Utama:**
- **Active Incidents:** Jumlah insiden aktif dengan status breakdown
- **Volunteer Status:** Online/offline relawan
- **Resource Allocation:** Aset yang sedang digunakan
- **Weather Alert:** Data cuaca dari BMKG (real-time)
- **Recent Activities:** Log aktivitas terbaru

**Interaksi:**
```
Klik incident card → Detail operasi & timeline
Klik volunteer → Profil & penugasan saat ini
Klik resource → History penggunaan
```

### Dashboard Command Center (Admin)
**Akses:** Menu "Admin" > "Command Center"

**Menampilkan:**
- Geographic map dengan incident markers
- Cluster analysis (area dengan incident tinggi)
- Escalation level trend
- Team workload distribution

**Fitur:**
- Filter by kabupaten, jenis bencana, date range
- Export data (CSV, PDF)
- Real-time refresh (auto-update)

### Dashboard Publik
**URL:** `https://nurisk.lpbi-nu.or.id/public`

**Menampilkan (tanpa autentikasi):**
- Incident yang di-publish
- Contact emergency
- Map distribusi bantuan
- Statistik bencana bulanan

---

## MANAJEMEN PENGGUNA

### Admin: Kelola User

**Akses:** Menu "Admin" > "Pengguna"

#### Membuat User Baru
1. Klik tombol **"+ Tambah Pengguna"**
2. Isi form:
   - **Email:** user@example.com (unique)
   - **Nama Lengkap:** Sesuai identitas
   - **Nomor HP:** Format 62812xxx
   - **Jabatan:** Pilih dari dropdown
   - **Wilayah Kerja:** Kabupaten/kecamatan
   - **Role:** Pilih role utama
3. Sistem akan generate **temporary password**
4. User menerima email dengan:
   - Link setup akun
   - Temporary password
   - Panduan login
5. User harus **set password baru** pada first login

#### Edit User
1. Klik nama user → "Edit"
2. Update informasi yang diperlukan
3. Jika ubah role: Sistem akan reset permissions
4. **Save**

#### Reset Password
1. Klik user → "Lebih Lanjut" > "Reset Password"
2. System mengirim email reset link
3. User klik link → set password baru
4. Berlaku 24 jam

#### Nonaktifkan User
1. Klik user → "Status" > "Nonaktifkan"
2. Konfirmasi: Semua session user akan dihapus
3. User tidak bisa login sampai di-reactivate

#### Hapus User (Permanen)
1. Klik user → "Lebih Lanjut" > "Hapus"
2. **Peringatan:** Data tetap tersimpan (soft delete)
3. Recovery: Admin bisa restore dalam 30 hari

### User: Kelola Profil Sendiri

**Akses:** Klik avatar (top-right) > "Profil Saya"

**Edit Profil:**
1. Klik "Edit Profil"
2. Update data:
   - Foto profil (upload JPG/PNG max 2MB)
   - Nomor HP
   - Alamat
   - Keahlian/Sertifikasi (jika relawan)
3. **Simpan**

**Ubah Password:**
1. Tab "Keamanan"
2. Masukkan password lama
3. Masukkan password baru (2x untuk konfirmasi)
4. **Update**

**Manajemen Sesi:**
1. Tab "Sesi Aktif"
2. Lihat device/browser yang login
3. Klik "Logout Everywhere" untuk sign-out dari semua device

---

## OPERASI BENCANA

### Membuat Incident Baru

**Akses:** Menu "Operasi" > "Insiden" > "Buat Baru"

**Form Insiden:**

```
INFORMASI DASAR:
├── Judul Insiden*          : [text] Nama/deskripsi singkat
├── Jenis Bencana*          : [dropdown] Gempa, Banjir, Angin, dll
├── Lokasi (Kabupaten)*     : [dropdown] Pilih wilayah
├── Koordinat Peta*         : [map picker] Klik di map atau masukkan lat/lng
├── Tanggal Kejadian*       : [date] Format DD/MM/YYYY
├── Waktu Kejadian          : [time] Format HH:MM
├── Deskripsi Singkat       : [textarea] Detail awal

INFORMASI IMPACT:
├── Estimasi Korban         : [number] Jiwa
├── Estimasi Terluka        : [number] Jiwa
├── Estimasi Hilang         : [number] Jiwa
├── Kerusakan Infrastruktur  : [dropdown] Ringan/Sedang/Berat

ESKALASI:
├── Level Eskalasi*         : [radio] Level 1-5
│   • Level 1: Local response
│   • Level 2: District support
│   • Level 3: Provincial activation
│   • Level 4: National support
│   • Level 5: International aid
├── Alasan Eskalasi         : [text] Justifikasi

VISIBILITY:
├── Publikasi Publik        : [checkbox] Tampilkan di dashboard publik
└── Status Awal*            : [dropdown] DRAFT / REGISTERED
```

**Workflow:**
```
Buat form → Simpan → Status DRAFT
                        ↓
                    Review data
                        ↓
                    Klik "Daftarkan"
                        ↓
                    Status REGISTERED
                        ↓
                    Tim verifikasi (24h)
                        ↓
                    Status VALIDATED / REJECTED
```

### Detail Incident

**Layout:** Tab-based interface

#### Tab: Overview
- Informasi dasar incident
- Map dengan incident location
- Timeline events
- Status history

#### Tab: Penugasan
**Assign Tim:**
1. Klik "Buat Penugasan Baru"
2. Pilih relawan/tim
3. Tentukan:
   - **Tipe Tugas:** Assessment, Rescue, Medical, Supply, Media
   - **Priority:** High/Medium/Low
   - **Deadline:** Kapan harus selesai
   - **Lokasi Tugas:** Specific area dalam incident
4. Klik "Assign"

**Monitor Tugas:**
- Real-time status update
- Check-in location tracking
- Completion proof (photo/document)

#### Tab: Assessment
- List penilaian dampak yang telah dilakukan
- Skor agregat kerusakan
- Rekomendasi bantuan

#### Tab: Logistik
- Resource yang dialokasikan
- Stock yang sudah dikeluarkan
- Kebutuhan yang belum terpenuhi

#### Tab: Timeline
- Chronological event log
- Status changes dengan timestamp
- Approval records

#### Tab: Documents
- Upload/download dokumen
- Letter yang dikirim
- Media evidence

### Tracking Operasi

**Akses:** Menu "Operasi" > "Tracking"

**Map View:**
- Visualisasi semua incident aktif
- Color-coded by escalation level
- Cluster untuk area dengan banyak incident
- Heat map distribusi volunteer

**List View:**
- Sortable table semua incident
- Filter by status, jenis, wilayah, date
- Quick actions (view detail, assign, close)

**Export:**
- **CSV:** Untuk analisis di Excel
- **PDF:** Report formal dengan logo
- **GeoJSON:** Untuk import di GIS

### Menutup Incident

1. Klik incident → "More" > "Close Incident"
2. Konfirmasi:
   - Assessment sudah final
   - Relawan sudah di-checkout
   - Logistik sudah di-selesaikan
3. Masukkan **Final Report** (optional)
4. Klik "Close"
5. Status berubah → RESOLVED → CLOSED (auto, 30 hari)

---

## PENILAIAN DAMPAK (ASSESSMENT)

### Membuat Assessment

**Akses:** Menu "Assessment" > "Penilaian Baru"

**Step 1: Pilih Insiden**
- Cari atau pilih dari dropdown
- Atau: Buat dari detail incident → Tab Assessment

**Step 2: Informasi Penilaian**
```
├── Penilai Utama*          : [user picker] Siapa yang menilai
├── Tanggal Penilaian*      : [date]
├── Lokasi Penilaian        : [map] Bisa berbeda dari incident
├── Catatan Awal            : [textarea]
└── Evidence Upload         : [file] Foto, video (max 20 files)
```

**Step 3: Dampak Kemanusiaan**
```
JUMLAH KORBAN:
├── Tewas                   : [number]
├── Luka-Luka              : [number]
├── Hilang                  : [number]
├── Mengungsi               : [number]

KEBUTUHAN DASAR:
├── Air Bersih              : Kebutuhan harian (liter)
├── Makanan                 : Kebutuhan harian (porsi)
├── Obat-Obatan            : Jenis & jumlah
├── Tenda/Tempat Tinggal   : Unit kebutuhan
├── Pakaian                : Kebutuhan (item)

KONDISI KESEHATAN:
├── Penyakit yang Muncul    : [multi-select]
├── Kapasitas Medis Lokal   : [dropdown] Adequate/Limited/Critical
├── Tenaga Medis Tersedia   : [number] Orang

SKOR DAMPAK KEMANUSIAAN:   [Auto-calculated]
```

**Step 4: Dampak Infrastruktur**
```
├── Rumah Rusak Berat       : [number] Unit
├── Rumah Rusak Sedang      : [number] Unit
├── Rumah Rusak Ringan      : [number] Unit
├── Fasilitas Umum Rusak    : [multi-select] 
│   - Sekolah, Puskesmas, Pasar, Jalan, Jembatan
├── Perkiraan Kerusakan     : [currency] Rp
└── SKOR DAMPAK INFRA:      [Auto-calculated]
```

**Step 5: Dampak Lingkungan**
```
├── Lahan Pertanian Rusak   : [hectare]
├── Pohon Roboh             : [number]
├── Pencemaran Air          : [dropdown] None/Minor/Moderate/Severe
├── Pencemaran Udara        : [dropdown] None/Minor/Moderate/Severe
├── Kondisi Drainase        : [dropdown] Normal/Terganggu/Blocked
└── SKOR DAMPAK LINGKUNGAN: [Auto-calculated]
```

**Step 6: Rekomendasi Bantuan**
```
├── Bantuan Prioritas 1     : [textarea + urgency dropdown]
├── Bantuan Prioritas 2     : [textarea + urgency dropdown]
├── Bantuan Prioritas 3     : [textarea + urgency dropdown]
├── Durasi Bantuan Estimasi : [number] Hari/Minggu/Bulan
├── Koordinasi dengan Pihak : [text] Instansi lain
└── Catatan Khusus          : [textarea]
```

**Step 7: Review & Submit**
- Preview semua data
- Cek attachment sudah lengkap
- Klik "Submit untuk Approval"
- Status: DRAFT → PENDING_APPROVAL

### Approval Assessment (Kepemimpinan)

**Akses:** Menu "Assessment" > "Perlu Approval"

**Review:**
1. Buka assessment
2. Cek semua data, evidence, rekomendasi
3. Pilih: **Approve** atau **Reject**
4. Jika Reject: Tulis alasan (kembali ke assessor)
5. Jika Approve:
   - Status: APPROVED
   - Data linked ke inventory system
   - Notifikasi ke logistik

### Lihat Report Assessment

**Akses:** Menu "Assessment" > "Laporan"

**Fitur:**
- Filter by status, date, assessor
- Search by incident
- Export to PDF (formal report format)
- View scoring breakdown
- Compare multiple assessments

---

## MANAJEMEN RELAWAN

### Pendaftaran Relawan Baru

**Untuk Calon Relawan (Self-Service):**
1. **URL:** `https://nurisk.lpbi-nu.or.id/volunteer-register`
2. **Isi Form:**
   - Nama lengkap, KTP/ID
   - Email, telepon
   - Alamat & wilayah
   - Keahlian (Pilih dari daftar)
   - Sertifikasi (jika ada)
   - Availability (kapan siap bertugas)
3. **Submit**
4. Status: PENDING → Tim verifikasi manual

**Untuk Admin (Mendaftarkan):**
1. Menu "Relawan" > "Pendaftaran" > "+ Baru"
2. Isi data relawan
3. Sistem auto-generate username & password temporary
4. Relawan terima email dengan akses

### Kelola Relawan

**Akses:** Menu "Relawan" > "Data Relawan"

**List Relawan:**
- Filter: Status (Active/Inactive/Suspended), Keahlian, Wilayah
- Sortable: Nama, join date, last activity
- Quick actions: View, Edit, Assign, Suspend

**Edit Profil Relawan:**
1. Klik nama → "Edit"
2. Update:
   - Informasi kontak
   - Keahlian (add/remove)
   - Sertifikasi & training
   - Availability
   - Emergency contact
3. **Save**

**Suspend/Unsuspend:**
- Suspend: Relawan tidak bisa accept task
- Temporary atau permanen
- Reason: Dokumentasikan alasan

### Assign Relawan ke Task

**Dari Incident Detail:**
1. Tab "Penugasan"
2. Klik "+ Buat Penugasan Baru"
3. **Pilih Relawan:**
   - Search by name/skill
   - Filter: Keahlian yang sesuai
   - Filter: Available (tidak dalam task lain)
4. **Tentukan Detail:**
   ```
   ├── Task Type             : Assessment/Rescue/Medical/Supply/Media
   ├── Priority              : High/Medium/Low
   ├── Location              : Specific area
   ├── Start Date/Time       : Kapan dimulai
   ├── Deadline              : Deadline selesai
   ├── Description           : Detail task
   └── Attachment            : Briefing document
   ```
5. **Notify Relawan:**
   - SMS notification
   - In-app notification
   - Email
6. **Save** → Relawan menerima penugasan

### Shift Management

**Untuk Task Panjang:**

1. Dari incident penugasan
2. Buat shift schedule:
   ```
   ├── Shift 1: 06:00-14:00 (Pagi)
   ├── Shift 2: 14:00-22:00 (Sore)
   ├── Shift 3: 22:00-06:00 (Malam)
   ```
3. Assign relawan per shift
4. Rotate jika ada orang baru

### Relawan: Accept/Reject Task

**Push Notification** → Relawan buka app

**Dialog:**
```
Task dari [Incident Name]
Jenis: [Task Type]
Lokasi: [Location]
Deadline: [Deadline]

[Terima] [Tolak]
```

**Jika Terima:**
- Status: ACCEPTED
- Countdown: Berapa lama sampai deadline
- GPS tracking di-aktifkan
- Mulai check-in

**Jika Tolak:**
- Wajib tulis alasan
- Sistem assign ke relawan lain
- Notifikasi ke koordinator

### Track Relawan (Real-time)

**Akses:** Menu "Operasi" > "Relawan" > "Map"

**Fitur:**
- Live GPS tracking per relawan
- Last location update timestamp
- Status indicator: On-task / Available / Offline
- Click relawan → detail & communication

**Safety Check:**
- Regular auto-check-in (every 1-2 hours)
- Missed check-in alert → koordinator
- Manual SOS button untuk relawan

---

## LOGISTIK & INVENTORY

### Dashboard Inventory

**Akses:** Menu "Logistik" > "Inventory"

**Overview:**
- Total aset di sistem
- Breakdown by kategori
- Stock levels per gudang
- Item yang ready untuk respons

### Manajemen Aset

**Tambah Aset Baru:**
1. Menu "Logistik" > "Master Aset" > "+ Aset Baru"
2. Isi form:
   ```
   ├── Nama Aset*            : [text] Tenda, selimut, makanan, dll
   ├── Kategori*             : [dropdown] Shelter/Medical/Food/etc
   ├── Deskripsi             : [textarea] Spesifikasi detail
   ├── Unit*                 : [select] Pcs/Box/Karung/Unit
   ├── Nilai Perolehan       : [currency] Harga satuan
   ├── Foto Aset             : [image upload]
   └── Supplier/Donor        : [text] Siapa memberikan/sumber
   ```
3. **Save**

**Edit Aset:**
1. Cari aset di list
2. Klik → "Edit"
3. Update informasi
4. **Save**

### Stock Management

**Lihat Stock Per Gudang:**

**Akses:** Menu "Logistik" > "Stock Gudang"

```
Gudang: [Dropdown]
├── Total Item: XX
├── Total Value: Rp XXX
├── Last Updated: [timestamp]

TABLE:
Aset              | Qty   | Unit   | Kondisi  | Location
─────────────────────────────────────────────────
Tenda 2x3        | 150   | Pcs    | Baik     | Rak A1
Selimut          | 500   | Pcs    | Baik     | Rak B2
Mie Instan       | 2000  | Bks    | Baik     | Rak C1
...
```

**Filter & Search:**
- By kategori aset
- By kondisi (Baik/Cukup/Rusak)
- Search by nama aset

### Stok Opname (Verifikasi)

**Procedure:**
1. Menu "Logistik" > "Stok Opname" > "+ Buat"
2. Pilih gudang & tanggal
3. Print checklist atau scan QR per item
4. Input jumlah aktual di lapangan
5. System otomatis compare:
   - Expected qty vs Actual qty
   - Highlight discrepancies
6. Approve → Auto-adjust inventory

### Mutasi Stok (Pemindahan)

**Transfer antar gudang:**

1. Menu "Logistik" > "Mutasi Stok" > "+ Mutasi Baru"
2. Form:
   ```
   ├── Dari Gudang*          : [dropdown]
   ├── Ke Gudang*            : [dropdown] atau Lokasi insiden
   ├── Tanggal Mutasi*       : [date]
   ├── Alasan*               : [dropdown]
   │   - Relief distribution
   │   - Stock consolidation
   │   - Equipment rotation
   ├── Detail Barang:
   │   • Aset [dropdown]
   │   • Qty [number]
   │   • Kondisi [dropdown]
   │   + Tambah baris
   └── Catatan              : [textarea]
   ```
3. **Save**
4. Status: PENDING → APPROVED → IN_TRANSIT → COMPLETED

**Track Mutasi:**
- In real-time
- GPS tracking kendaraan
- Proof of delivery (photo)
- Digital signature penerima

### Permintaan Logistik (dari Incident)

**Dari Koordinator Operasi:**

1. Menu "Operasi" > Incident detail > Tab "Logistik"
2. Klik "+ Permintaan Baru"
3. Form:
   ```
   ├── Insiden*              : [Auto-populated]
   ├── Kebutuhan Urgent*     : [checkbox] Urgent atau tidak
   ├── Deadline              : [date/time]
   ├── Detail Barang:
   │   • Aset [dropdown]
   │   • Qty Diminta [number]
   │   • Prioritas [dropdown]
   │   + Tambah
   └── Catatan Khusus       : [textarea]
   ```
4. **Submit**

**Dari Pengelola Logistik:**

1. Menu "Logistik" > "Permintaan" > "Pending"
2. Review kebutuhan
3. Check stock availability
4. Approve → Auto-create mutasi stok
5. Atau Reject + reason

### Report & Analytics

**Akses:** Menu "Logistik" > "Report"

**Available Reports:**
- **Stock Summary:** Inventory per gudang & total value
- **Movement History:** Mutation log dalam periode
- **Utilisasi Aset:** Berapa persen aset yang digunakan vs stored
- **Supplier Performance:** Delivery time, quality
- **Cost Analysis:** Budget spend vs realisasi

**Export:**
- CSV untuk Excel
- PDF untuk presentasi
- Schedule automated report (email weekly/monthly)

---

## TATA KELOLA ORGANISASI

### Struktur Organisasi

**Akses:** Menu "Governance" > "Struktur Organisasi"

**View:**
- Org chart tree view
- Dapat di-expand/collapse
- Click position → lihat pengguna saat ini

### Kelola Posisi (Jabatan)

**Tambah Posisi Baru:**
1. Menu "Governance" > "Master Posisi" > "+ Posisi"
2. Isi:
   ```
   ├── Nama Posisi*          : [text] Koordinator, Assessor, dll
   ├── Deskripsi             : [textarea]
   ├── Divisi/Bidang*        : [dropdown] Operasi/Logistik/Governance
   ├── Report To (Manager)*  : [user picker]
   ├── Level Organisasi*     : [dropdown] Level 1-5
   ├── Approval Authority    : [checkbox] Bisa approve decision?
   └── Permission Template   : [dropdown] Auto-assign permissions
   ```
3. **Save**

**Edit Posisi:**
1. Cari posisi
2. Klik → "Edit"
3. Update data & permission
4. **Save**

### Assign User ke Posisi

**Akses:** Menu "Governance" > "Penugasan Jabatan"

**Assign:**
1. Klik "+ Assign Baru"
2. Pilih:
   - **Pengguna** (user picker)
   - **Posisi** (position dropdown)
   - **Organisasi/Wilayah** (hierarchy)
   - **Tanggal Mulai** (start date)
   - **Tanggal Selesai** (end date, opsional)
3. **Save**

**History Penugasan:**
- Lihat semua penugasan historical
- Siapa → Posisi → Periode → Status

### Delegasi Wewenang

**Temporary Transfer Authority:**

1. Menu "Governance" > "Delegasi Wewenang"
2. Formulir:
   ```
   ├── Dari (Delegator)*     : [Auto = current user]
   ├── Kepada (Delegatee)*   : [user picker]
   ├── Wewenang*             : [multi-select]
   │   - Approve assessment
   │   - Approve incident
   │   - Assign relawan
   │   - etc
   ├── Periode*              : [date range]
   │   Start: [date]
   │   End: [date]
   ├── Alasan                : [textarea] Cuti, training, dll
   └── Catatan               : [textarea]
   ```
3. **Submit**
4. Notification ke delegatee
5. Status: ACTIVE ketika periode berlangsung
6. Auto-EXPIRED setelah end date

### Template Surat

**Akses:** Menu "Master" > "Template Surat"

**List Template:**
- Surat Permohonan Relawan
- Surat Penugasan
- Surat Rekomendasi Bantuan
- Surat Laporan Final
- Custom templates

**Edit Template:**
1. Pilih template
2. Klik "Edit"
3. Edit content dengan:
   - **Teks statis:** Normal typing
   - **Variable dynamic:** `{incident_name}`, `{date}`, `{assignee}`, dll
4. Preview template
5. **Save**

**Buat Surat dari Template:**
1. Dari incident → Tab "Documents"
2. Klik "+ Buat Surat"
3. Pilih template
4. Form auto-populated dengan variable
5. Edit jika perlu
6. **Generate** → PDF
7. **Sign Digitally** (dengan digital certificate)
8. **Send** atau **Print**

---

## DATA MASTER

### Jenis Bencana

**Akses:** Menu "Master" > "Jenis Bencana"

**Predefined:**
- Gempa Bumi
- Banjir & Banjir Bandang
- Angin Topan & Puting Beliung
- Tanah Longsor
- Tsunami
- Erupsi Gunung Api
- Kebakaran Hutan
- Kekeringan

**Custom (Admin):**
1. Tab "Custom"
2. Klik "+ Tambah"
3. Isi:
   - Nama jenis bencana
   - Deskripsi
   - Icon/Color
   - Typical impact assessment
4. **Save**

### Kabupaten & Wilayah

**Pre-populated:** 38 Kabupaten Jawa Tengah

**Struktur Hierarki:**
```
Kabupaten (38)
  └─ Kecamatan (500+)
       └─ Desa (8000+)
```

**Kegunaan:**
- Location filtering
- Geographic analysis
- Assignment by district
- Alert distribution

### Keahlian Relawan

**Akses:** Menu "Master" > "Keahlian"

**Predefined:**
- Pertolongan Pertama (First Aid)
- Penyelamatan (Search & Rescue)
- Medis (Medical Professional)
- Logistik (Logistics)
- Engineering (Structural Assessment)
- Media/Documentation
- Driver
- Community Mobilizer

**Custom Skills:**
1. Admin + "Skill"
2. Isi nama & deskripsi
3. **Save**

### Kategori Aset

**Predefined:**
- Shelter (Tenda, tarp, kasur)
- Food & Water (Makanan, air minum)
- Medical (Obat, peralatan medis)
- Equipment (Generator, power supply)
- Transportation (Kendaraan)
- Documentation (Camera, printer)
- Communication (Radio, walkie-talkie)

---

## INTEGRASI EKSTERNAL

### Weather Integration (BMKG)

**Automatic:**
- Real-time weather data dari Badan Meteorologi Klimatologi Geofisika
- Alert jika ada warning cuaca ekstrem
- Historical data untuk analysis

**Dashboard Widget:**
```
CUACA SAAT INI:
├── Temperatur: 28°C
├── Kelembaban: 75%
├── Kecepatan Angin: 15 km/h
├── Prediksi 24h: Hujan lebat
└── Alert: ⚠️ Potensi banjir 18:00-24:00
```

**Usage:**
- Display di dashboard operasi
- Factor dalam eskalasi level
- Alert untuk volunteer safety

### GIS/Map Integration

**Features:**
- Interactive map dengan:
  - Incident locations (markers)
  - Volunteer positions (live GPS)
  - Gudang/Resource locations
  - District boundaries
  - Elevation/topography

**Basemap Options:**
- OpenStreetMap
- Satellite imagery
- Topographic
- Heat map (incident density)

**Interaksi:**
- Click location → create incident
- Draw radius → impact zone
- Export map view

### Media Processing

**Automatic Image Optimization:**

Ketika relawan upload foto:
1. Auto-resize ke multiple resolutions
2. Generate WebP format (compression)
3. Extract EXIF (timestamp, location)
4. Store terstruktur per incident

**Auto-Generated:**
- Thumbnail (200x200px)
- Preview (800x800px)
- Full (2000x2000px)
- Original (backup)

---

## TROUBLESHOOTING

### Tidak Bisa Login

**Symptoms:** Error message saat input password

**Solutions:**
1. **Lupa password?**
   - Klik "Forgot Password"
   - Input email → cek inbox
   - Klik link → set password baru

2. **Akun belum aktif?**
   - Cek email untuk activation link
   - Klik link → aktifkan akun
   - Hubungi admin jika tidak ada email

3. **Akun di-suspend?**
   - Hubungi admin untuk info
   - Admin bisa lihat di User > Status

4. **Browser issue?**
   - Clear cookies & cache
   - Try different browser
   - Disable extensions (VPN, ad-blocker)

### Incident Tidak Muncul di Dashboard

**Solutions:**
1. **Filter terlalu ketat?**
   - Reset filters → lihat "Tampilkan Semua"
   - Check status filter (mungkin sudah closed)

2. **Belum di-register?**
   - Incident masih DRAFT
   - Klik incident → "Register"
   - Admin harus approve

3. **Permission issue?**
   - Cek role Anda
   - Beberapa incident hanya visible untuk tertentu
   - Hubungi admin untuk access

### GPS Tracking Tidak Jalan

**Check:**
1. **Device GPS enabled?**
   - Settings > Location > ON
   - App permission untuk location

2. **Signal bagus?**
   - Weak signal di area remote
   - Tunggu beberapa saat
   - Move ke area terbuka

3. **Battery?**
   - GPS konsumsi baterai banyak
   - Charge device
   - Consider battery saving mode

**For Admin:**
- Menu "Operasi" > "Relawan" > "GPS History"
- Check last known position & timestamp

### Form Error Saat Submit

**Typical Issues:**
1. **Required field kosong:**
   - Lihat error message merah
   - Isi field yang required (ada *)

2. **Format salah:**
   - Email harus: user@domain.com
   - Phone harus: 62812xxx
   - Date harus: DD/MM/YYYY

3. **File terlalu besar:**
   - Max: 20 MB per file
   - Format: JPG, PNG, PDF
   - Compress atau resize

4. **Duplicate data:**
   - Email sudah terdaftar
   - Use unique email atau reset
   - Contact admin jika perlu recovery

**Solution:**
- Scroll ke error message
- Fix field sesuai instruksi
- Try submit lagi

### Logistik Stok Tidak Match

**Stok di sistem ≠ Stok fisik**

**Root Causes:**
1. **Manual entry error**
   - User masukkan qty salah
   - Lakukan stok opname ulang

2. **Unrecorded movement**
   - Barang diambil tapi tidak di-record
   - Create mutasi untuk sync

3. **Damaged goods**
   - Barang rusak saat transit
   - Update kondisi → reduce qty

**Fix:**
1. Menu "Logistik" > "Stok Opname"
2. Verifikasi semua item di gudang
3. Input actual qty
4. System update automatic
5. Review discrepancies log

### Assessment Stuck di "Pending"

**Not getting approved?**

**Check:**
1. **Submission lengkap?**
   - Cek form: semua data terisi
   - Evidence attached
   - Rekomendasi clear

2. **Approval belum?**
   - View assessment
   - Klik "Request Approval"
   - Follow-up ke approver

3. **Rejected?**
   - Read rejection reason
   - Fix issue yang disebutkan
   - Resubmit

**For Approver:**
- Menu "Assessment" > "Pending"
- Review, discuss dengan assessor jika perlu
- Approve/Reject dengan reason

### Performance Issue (Lambat)

**Solutions:**
1. **Clear browser cache**
   - Settings > Clear browsing data
   - Restart browser

2. **Check internet**
   - Speed test: fast.com
   - Minimum 3 Mbps for good experience
   - Stable connection important

3. **Too much data loaded?**
   - Use filters untuk reduce records
   - Search specific incident
   - Don't open too many tabs

4. **Server issue?**
   - Check status page: nurisk.lpbi-nu.or.id/status
   - Try again after 5 minutes
   - Contact IT jika persist

---

## FAQ

### General

**Q: Apa bedanya Incident vs Assessment?**
A: Incident adalah kejadian bencana. Assessment adalah penilaian dampak dari incident tersebut. Satu incident bisa memiliki multiple assessments dari different teams/locations.

**Q: Berapa lama data tersimpan?**
A: Data permanent (tidak dihapus otomatis). Soft-deleted records dapat di-recover dalam 30 hari. Archiving untuk closed incident adalah manual (admin).

**Q: Bisa diakses offline?**
A: Saat ini online-only. Untuk area terpencil, gunakan mobile app dengan cached data (limited functionality).

**Q: Bagaimana privacy data pengguna?**
A: Data user confidential. Password di-hash (tidak bisa dibaca). Activity logged untuk audit. GDPR compliant data handling.

### Authentication

**Q: Berapa lama sesi bertahan?**
A: 30 hari tanpa activity. Jika auto-logout, login lagi.

**Q: Bisa multiple login saat bersamaan?**
A: Bisa 3 device sekaligus. Device ke-4 akan auto-logout device lama.

**Q: Apa itu 2FA?**
A: Two-Factor Authentication. Setelah password, masukkan kode 6-digit dari authenticator app. Lebih secure.

### Operations

**Q: Siapa yang bisa membuat incident?**
A: Koordinator operasi atau anyone dengan role yang sesuai. Incident awal status DRAFT bisa di-edit, belum REGISTERED. Setelah REGISTERED, hanya admin bisa edit.

**Q: Gimana relawan tahu task baru?**
A: Push notification real-time. Jika offline, terima notifikasi saat online.

**Q: Bisa assign satu relawan untuk multiple task?**
A: Bisa, tapi sistem akan warning jika ada time conflict. Management harus manual.

**Q: Apakah relawan bisa cancel task?**
A: Bisa dengan reason. Koordinator akan di-notify. Untuk task urgent, ada review process.

### Assessment

**Q: Apakah assessment harus selesai sebelum logistik?**
A: Tidak mandatory, tapi recommended. Assessment memberikan data untuk better resource allocation.

**Q: Bisa multiple assessment untuk satu incident?**
A: Ya, recommended untuk cross-validation. System aggregates scores.

**Q: Scoring logic itu gimana?**
A: Auto-calculated based on impact metrics. Formula:
```
Score = (Korban_Index * 40%) + (Infrastruktur * 35%) + (Lingkungan * 25%)
Range: 1-100 (Higher = More severe)
```

### Logistics

**Q: Kalau stok habis, apa yang terjadi?**
A: Permintaan akan di-queue pending. Admin dapat notifikasi. Bisa restock atau transfer dari gudang lain.

**Q: Bagaimana tracking kendaraan logistik?**
A: GPS otomatis recorded. Admin bisa track real-time di map. History tersimpan untuk compliance.

**Q: Bisa return barang dari lapangan?**
A: Ya, create mutasi "Return" ke gudang. Kondisi barang di-assess. Damaged goods di-separate.

### Technical

**Q: API ada untuk integration?**
A: Ya, REST API dengan Sanctum token auth. Documentation: `/api/docs`

**Q: Bisa export data?**
A: CSV, PDF, JSON tersedia di berbagai screen. Schedule export juga bisa (email).

**Q: Database apa yang digunakan?**
A: SQLite (dev) atau MariaDB (production). Backup automatic daily.

**Q: Mana cloud atau on-premise?**
A: Configurable. Bisa di-deploy mana saja. Default: on-premise di server LPBI.

---

## APPENDIX: Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Open Search | `Cmd/Ctrl + K` |
| Go to Dashboard | `Cmd/Ctrl + H` |
| Quick Create Incident | `Cmd/Ctrl + N` |
| Open Settings | `Cmd/Ctrl + ,` |
| Logout | `Cmd/Ctrl + L` |
| Save Form | `Cmd/Ctrl + S` |
| Toggle Dark Mode | `Cmd/Ctrl + Shift + D` |
| Help | `Cmd/Ctrl + ?` |

---

## APPENDIX: Contact & Support

**Technical Support:**
- Email: support@nurisk.lpbi-nu.or.id
- Phone: +62-XX-XXXX-XXXX
- Chat: In-app support widget
- Hours: 08:00 - 20:00 WIB (Monday-Friday)

**Emergency (24/7):**
- Hotline: +62-XXX-XXXX-XXXX

**Dokumentasi & Training:**
- Wiki: confluence.lpbi-nu.or.id
- Video Tutorials: youtube.com/@LPBINU
- Training Schedule: nurisk.lpbi-nu.or.id/training

---

**Version History:**
- v2.0 (Juli 2024): Complete rewrite dengan new UI & features
- v1.5 (Jan 2024): Bug fixes & optimization
- v1.0 (Sept 2023): Initial release

**Last Updated:** 21 Juli 2024 | **Next Review:** 21 Oktober 2024

---

**Dokumentasi ini adalah living document. Update berkala akan dilakukan sesuai dengan development cycles.**

**Saran & Feedback: submit di https://nurisk.lpbi-nu.or.id/feedback**
