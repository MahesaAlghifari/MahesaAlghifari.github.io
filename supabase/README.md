# Supabase Backend Setup — Mahesa Alghifari Portfolio

Panduan menghubungkan portofolio pribadi Mahesa Alghifari (`https://kshntuksiljyfoivucmy.supabase.co`) ke Supabase PostgreSQL, Storage, Auth Admin, dan manajemen proyek melalui `/admin`.

> Selama `.env.local` belum diisi (`VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY`), frontend otomatis berjalan dalam mode fallback lokal memakai `src/data/*.ts`.

---

## 1. Buat / Buka Project Supabase
1. Login ke [Supabase Dashboard](https://supabase.com/dashboard) dan buka project (`kshntuksiljyfoivucmy` atau project baru).
2. Catat **Project URL** dan **anon public key** di **Project Settings → API**.

---

## 2. Jalankan Skema Final (`supabase/schema_mahesa.sql`)
Buka **SQL Editor** di Supabase Dashboard, salin seluruh isi **`supabase/schema_mahesa.sql`**, lalu klik **Run**:
- Membuat 7 tabel (`admin_users`, `site_settings`, `page_contents`, `projects` lengkap dengan kolom `discipline`, `case_study_sections`, `insights`, `leads`), trigger `set_updated_at()`, dan fungsi `is_admin()`.
- Mengaktifkan Row Level Security (RLS), kebijakan akses publik/admin, `GRANT` eksplisit untuk `anon` & `authenticated`, serta membuat bucket publik Storage **`media`**.
- Mengisi seed bersih `public.site_settings` (`id = 1`) versi **Mahesa Alghifari** tanpa data proyek lama.

---

## 3. Buat & Daftarkan Akun Admin
1. Buka **Authentication → Users → Add user** di Supabase Dashboard dan buat user admin (mis. `mahesawork.19@gmail.com`) beserta password.
2. Salin `User UID`, lalu jalankan SQL berikut di **SQL Editor**:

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

Restart `pnpm dev`, login ke `/admin/login`, dan kelola proyek langsung lewat `/admin/projects` dengan pemilih tab **Portfolio Tab (Discipline)**: `Design`, `Web Development`, atau `Photography`.
