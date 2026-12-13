# Supabase Backend Setup — Mahesa Alghifari Portfolio

Panduan menghubungkan portofolio pribadi Mahesa Alghifari (`https://kshntuksiljyfoivucmy.supabase.co`) ke Supabase PostgreSQL, Media Storage, Auth Admin, dan CMS Proyek (`/admin`).

> Selama `.env.local` belum diisi (`VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY`), frontend otomatis berjalan dalam mode fallback lokal memakai `src/data/*.ts`.

---

## 1. Arsitektur 4 Tabel Inti + Media Storage

Skema ramping di `supabase/schema_mahesa.sql` selaras 100% dengan halaman publik portofolio (`/`, `/work`, `/work/:slug`, `/about`, `/service`, `/contact`):

1. **`public.admin_users`** — Allowlist akses Admin (`/admin/login`) yang dicek oleh helper `is_admin()`.
2. **`public.site_settings`** — Identitas brand, tagline, email, nomor & pesan WhatsApp, link sosial media, serta flag SEO `robots_index`.
3. **`public.projects`** — Daftar proyek portofolio untuk **Selected Showcase** di Beranda dan tab **`Design` / `Web Development` / `Photography`** di `/work` (memakai kolom `discipline`).
4. **`public.case_study_sections`** — Tahapan & galeri detail studi kasus pada `/work/:slug`.
5. **Storage bucket `media`** — Bucket publik untuk upload & pengelolaan aset gambar proyek melalui **Media Library** (`/admin/media`).

---

## 2. Jalankan Skema di Supabase SQL Editor
1. Buka **SQL Editor** pada project Supabase Anda.
2. Salin seluruh isi **`supabase/schema_mahesa.sql`**, lalu klik **Run**.

---

## 3. Buat & Daftarkan Akun Admin
1. Buka **Authentication → Users → Add user** dan buat akun admin (mis. `mahesawork.19@gmail.com`) beserta password.
2. Salin `User UID`, lalu jalankan di **SQL Editor**:

```sql
INSERT INTO public.admin_users (user_id, email, role)
VALUES ('<USER_UUID_DARI_AUTH_USERS>', 'mahesawork.19@gmail.com', 'admin')
ON CONFLICT (user_id) DO NOTHING;
```

---

## 4. Isi `.env.local` di Project Root
Salin `.env.example` menjadi `.env.local`, lalu isi nilainya:

```env
VITE_SUPABASE_URL=https://kshntuksiljyfoivucmy.supabase.co
VITE_SUPABASE_ANON_KEY=<your-anon-key>
```

Restart `pnpm dev`, login ke `/admin/login`, lalu kelola proyek langsung melalui `/admin/projects` menggunakan pemilih **Portfolio Tab (Discipline)** (`Design`, `Web Development`, atau `Photography`).
