# Lab SGG Client — Situs Publik dan Portal Mahasiswa

**Proyek:** Lab SGG Client
**Versi:** 2.1.0

Aplikasi publik dan portal mahasiswa Laboratorium Survei Geodesi dan Geometri UPN "Veteran" Yogyakarta. Halaman publik dapat diakses tanpa akun; nilai dan peminjaman alat memerlukan login mahasiswa/asisten.

## Tech Stack

| Komponen | Versi |
|---|---|
| React | 19.2.x |
| Vite | 8.2.x |
| TypeScript | ~6.0.2 |
| React Router DOM | 7.18.x |
| Tailwind CSS | 4.3.x |

Pendukung: Radix UI, token Material Design, `clsx`, dan `tailwind-merge`.

## Fitur

### 1. Halaman Publik

- **Beranda**: hero laboratorium, profil lab, daftar praktikum aktif, agenda jadwal, dan modal login.
- **Pembelajaran/Akademik**: daftar praktikum, dosen pengampu, jadwal plug, dan materi kurikulum.
- Navigasi samping dengan scroll-spy untuk berpindah bagian materi.
- **Sewa Alat**: katalog alat yang dapat disewa, keranjang, jumlah unit, formulir penyewa, dan pengajuan tanpa akun.
- Halaman **Riset** sudah disiapkan tetapi sengaja dinonaktifkan sampai konten siap.

### 2. Autentikasi dan Akun

- Login mahasiswa/asisten memakai NIM dan password.
- Token Sanctum disimpan di browser.
- Route terlindungi untuk dashboard, nilai, alat, dan akun.
- Halaman akun: informasi profil, NIM, surel, dan ubah password.

### 3. Dashboard Mahasiswa

- Profil pengguna.
- Ringkasan nilai terbaru dari praktikum yang diikuti.
- Status kelulusan dan tautan ke halaman nilai lengkap.

### 4. Nilai

- Daftar praktikum yang diikuti beserta plug dan kelompok.
- Detail nilai per praktikum:
  - daftar pertemuan beserta parameter dan nilai,
  - daftar ujian yang sudah berstatus selesai,
  - komponen nilai ujian, nilai akhir, KKM, dan status kelulusan.
- Nilai pertemuan baru tersedia setelah tanggal pertemuan melewati masa tunggu yang ditentukan backend.
- Format tanggal dan nilai dibuat konsisten untuk tampilan mahasiswa.

### 5. Peminjaman Alat

- Katalog alat dengan pencarian, filter ketersediaan, dan detail kondisi.
- Keranjang peminjaman dengan pengaturan jumlah unit.
- Formulir pengajuan: keperluan, praktikum terkait, rentang waktu, dan alat yang dipinjam.
- Riwayat pengajuan beserta status menunggu/disetujui/ditolak.
- Detail pengajuan dan alat.

### 6. Sewa Alat

- Katalog alat sewa beserta tarif per hari dan ketersediaan unit.
- Keranjang sewa dengan langkah pengajuan.
- Formulir data penyewa: nama, nomor HP, institusi, email, dan periode sewa.
- Halaman konfirmasi setelah pengajuan berhasil.
- Endpoint publik dibatasi rate limit di backend.

### 7. UI dan Pengalaman Pengguna

- Layout responsif untuk desktop dan mobile.
- Tema terang/gelap.
- Modal login, modal detail alat, drawer keranjang, dan komponen empty state/loading.
- Notifikasi error global yang konsisten.

## Struktur Proyek

```text
src/
├── components/       # hero, profil lab, katalog, keranjang, modal, UI
│   ├── nilai/
│   └── ui/
├── contexts/         # auth, keranjang, error
├── hooks/            # scroll-spy dan helper UI
├── layouts/          # layout publik/portal
├── pages/            # Landing, Dashboard, Nilai, Alat, Sewa, Akun
├── routes/           # protected route
├── services/         # API public, auth, nilai, alat, peminjaman, sewa
├── styles/           # token dan komponen
└── utils/            # format nilai/tanggal, error, cn
```

## Menjalankan

```bash
npm install
npm run dev
```

Environment:

```env
VITE_API_URL=
```

Kosongkan untuk memakai proxy development ke backend; isi URL backend untuk deployment terpisah.

Perintah lain:

```bash
npm run build
npm run preview
npm run lint
```

## Konvensi Pengembangan

- Komponen dan halaman: `PascalCase`.
- Hook: `camelCase`.
- Service, util, helper: `kebab-case`.
- Branch: `fix/`, `feat/`, `refactor/`, `style/`, `docs/`.
- Commit: `<type>(<scope>): <short summary>`.

## Catatan

- Perhitungan nilai, ketersediaan alat, dan data akademik berasal dari API backend.
- Halaman `/test` adalah halaman internal design system dan tidak ditampilkan di navigasi utama.
