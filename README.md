<div align="center">

# 📜 Meramu Biru

**Ruang arsip puisi digital — tempat kata-kata menemukan bentuknya.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3FCF8E?style=flat-square&logo=supabase)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Vercel-Deployed-000?style=flat-square&logo=vercel)](https://meramu-biru.vercel.app)

[Live Demo →](https://meramu-biru.vercel.app)

</div>

---

## ✨ Tentang

**Meramu Biru** adalah platform puisi digital dengan estetika editorial yang terinspirasi dari cetak fisik. Dibangun untuk memberikan pengalaman membaca puisi yang tenang, intim, dan fokus — jauh dari kebisingan visual.

## 🎨 Filosofi Desain

- **Palet warna biru pastel** sebagai identitas utama
- **Tipografi editorial** menggunakan Space Grotesk, Crimson Pro, dan Space Mono
- **Tata letak minimalis** yang mengutamakan konten
- **Tekstur kertas halus** (noise overlay) untuk nuansa cetak

## 🛠️ Tech Stack

| Layer | Teknologi |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Bahasa** | TypeScript |
| **Styling** | Tailwind CSS 4 |
| **Database** | Supabase (PostgreSQL) |
| **Auth** | Supabase Auth |
| **Deployment** | Vercel |

## 📁 Struktur Proyek

```
meramu_biru/
├── app/
│   ├── admin/          # Panel admin (CRUD puisi)
│   │   ├── create/     # Halaman tulis puisi baru
│   │   ├── edit/[id]/  # Halaman edit puisi
│   │   └── page.tsx    # Dashboard admin
│   ├── login/          # Halaman login admin
│   ├── poems/[id]/     # Halaman baca puisi
│   ├── globals.css     # Design tokens & utilitas
│   ├── layout.tsx      # Root layout
│   ├── navbar.tsx      # Navigasi
│   └── page.tsx        # Halaman utama (indeks puisi)
├── lib/
│   ├── supabase.ts     # Supabase client (browser)
│   ├── supabase-server.ts  # Supabase client (server)
│   └── auth.ts         # Utilitas autentikasi
├── middleware.ts       # Route protection
└── supabase-schema.sql # Skema database
```

## 🚀 Memulai

### Prasyarat

- [Node.js](https://nodejs.org/) v18+
- Akun [Supabase](https://supabase.com/)

### Instalasi

```bash
# Clone repository
git clone https://github.com/rimantmp/meramu-biru.git
cd meramu-biru

# Install dependencies
npm install

# Salin file environment
cp .env.local.example .env.local
```

### Konfigurasi Supabase

1. Buat project baru di [Supabase Dashboard](https://app.supabase.com/)
2. Jalankan `supabase-schema.sql` di SQL Editor Supabase
3. Isi `.env.local` dengan kredensial Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### Jalankan Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## 📋 Fitur

- 📖 **Arsip Puisi** — Daftar puisi dengan tata letak editorial
- 📝 **Panel Admin** — CRUD puisi (buat, baca, ubah, hapus)
- 📅 **Ubah Tanggal Publikasi** — Atur tanggal publikasi secara manual
- 🔐 **Autentikasi** — Login admin dengan Supabase Auth
- 🛡️ **Row Level Security** — Hanya admin yang dapat mengelola puisi
- 📱 **Responsif** — Tampil optimal di desktop dan mobile

## 🌐 Deployment

Project ini di-deploy menggunakan [Vercel](https://vercel.com):

1. Import repository dari GitHub
2. Tambahkan environment variables di Vercel Dashboard
3. Deploy!

> Setiap push ke branch `main` akan otomatis trigger deployment baru.

## 📄 Lisensi

Hak cipta © 2026 Meramu Biru. Seluruh hak dilindungi.

---

<div align="center">
  <sub>Dibangun dengan ☕ dan keheningan.</sub>
</div>
