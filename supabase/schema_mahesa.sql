-- Mahesa Alghifari Portfolio — Unified & Idempotent Supabase Schema
-- Target project: https://kshntuksiljyfoivucmy.supabase.co
-- Consolidates migrations 001..013 + projects.discipline + explicit grants + clean site_settings seed.

-- 1. Timestamp trigger helper
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- 2. Admin allowlist & helper
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  role text NOT NULL DEFAULT 'admin',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = (SELECT auth.uid())
  );
$$;

-- 3. Singleton site settings
CREATE TABLE IF NOT EXISTS public.site_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  site_name text NOT NULL,
  tagline text NOT NULL,
  contact_email text NOT NULL,
  whatsapp_number text NOT NULL DEFAULT '',
  whatsapp_message text NOT NULL DEFAULT '',
  response_time_text text NOT NULL,
  copyright_start_year integer NOT NULL DEFAULT 2025,
  work_disclaimer text NOT NULL DEFAULT '',
  nav_links jsonb NOT NULL DEFAULT '[]'::jsonb,
  footer_services jsonb NOT NULL DEFAULT '[]'::jsonb,
  footer_company jsonb NOT NULL DEFAULT '[]'::jsonb,
  social_links jsonb NOT NULL DEFAULT '[]'::jsonb,
  legal_links jsonb NOT NULL DEFAULT '[]'::jsonb,
  robots_index boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS whatsapp_number text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS whatsapp_message text NOT NULL DEFAULT '';

DROP TRIGGER IF EXISTS trg_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 4. JSONB page contents
CREATE TABLE IF NOT EXISTS public.page_contents (
  slug text PRIMARY KEY CHECK (
    slug IN ('home', 'services', 'web-development', 'performance-marketing', 'about', 'contact')
  ),
  data jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_page_contents_updated_at ON public.page_contents;
CREATE TRIGGER trg_page_contents_updated_at
  BEFORE UPDATE ON public.page_contents
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 5. Portfolio projects / case studies (includes 002..013 + discipline)
CREATE TABLE IF NOT EXISTS public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  industry text NOT NULL,
  category text NOT NULL CHECK (category IN ('Web Development', 'Performance Marketing', 'Digital Experience')),
  discipline text NOT NULL DEFAULT 'Design' CHECK (discipline IN ('Design', 'Web Development', 'Photography')),
  services text NOT NULL,
  overview text NOT NULL,
  tone text NOT NULL DEFAULT 'visual-blue' CHECK (tone IN ('visual-blue', 'visual-cream', 'visual-navy', 'visual-violet')),
  mockup_style text NOT NULL DEFAULT 'none' CHECK (
    mockup_style IN (
      'none',
      'slate-macbook',
      'studio-glass',
      'volcanic-laptop',
      'neon-tablet',
      'graphite-laptop'
    )
  ),
  mockup_backdrop_text text,
  mockup_backdrop_left text,
  mockup_backdrop_right text,
  mockup_fit text,
  cover_image_url text,
  scope_label text,
  overview_title text,
  overview_image_url text,
  client_name text,
  timeline text,
  live_url text,
  repo_url text,
  stack_keys jsonb NOT NULL DEFAULT '[]'::jsonb,
  gallery_images jsonb NOT NULL DEFAULT '[]'::jsonb,
  metrics jsonb NOT NULL DEFAULT '[]'::jsonb,
  is_fictional boolean NOT NULL DEFAULT false,
  is_featured_home boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS discipline text NOT NULL DEFAULT 'Design',
  ADD COLUMN IF NOT EXISTS scope_label text,
  ADD COLUMN IF NOT EXISTS overview_title text,
  ADD COLUMN IF NOT EXISTS overview_image_url text,
  ADD COLUMN IF NOT EXISTS client_name text,
  ADD COLUMN IF NOT EXISTS timeline text,
  ADD COLUMN IF NOT EXISTS live_url text,
  ADD COLUMN IF NOT EXISTS repo_url text,
  ADD COLUMN IF NOT EXISTS stack_keys jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS gallery_images jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS metrics jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS mockup_style text NOT NULL DEFAULT 'none',
  ADD COLUMN IF NOT EXISTS mockup_backdrop_text text,
  ADD COLUMN IF NOT EXISTS mockup_backdrop_left text,
  ADD COLUMN IF NOT EXISTS mockup_backdrop_right text,
  ADD COLUMN IF NOT EXISTS mockup_fit text;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conrelid = 'public.projects'::regclass
      AND conname = 'projects_discipline_check'
  ) THEN
    ALTER TABLE public.projects
      ADD CONSTRAINT projects_discipline_check
      CHECK (discipline IN ('Design', 'Web Development', 'Photography'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_projects_status_sort ON public.projects (status, sort_order);
CREATE INDEX IF NOT EXISTS idx_projects_category_status_sort ON public.projects (category, status, sort_order);
CREATE INDEX IF NOT EXISTS idx_projects_discipline_status_sort ON public.projects (discipline, status, sort_order);

DROP TRIGGER IF EXISTS trg_projects_updated_at ON public.projects;
CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 6. Case study sections (normalized 1-to-many)
CREATE TABLE IF NOT EXISTS public.case_study_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  section_key text NOT NULL,
  section_label text NOT NULL,
  heading text NOT NULL,
  short_summary text,
  text text NOT NULL,
  deliverables jsonb NOT NULL DEFAULT '[]'::jsonb,
  images jsonb NOT NULL DEFAULT '[]'::jsonb,
  is_notice boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  UNIQUE (project_id, section_key)
);

ALTER TABLE public.case_study_sections
  ADD COLUMN IF NOT EXISTS short_summary text,
  ADD COLUMN IF NOT EXISTS deliverables jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS images jsonb NOT NULL DEFAULT '[]'::jsonb;

CREATE INDEX IF NOT EXISTS idx_case_study_sections_project_sort ON public.case_study_sections (project_id, sort_order);

-- 7. Insights articles
CREATE TABLE IF NOT EXISTS public.insights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  category text NOT NULL,
  published_date text NOT NULL,
  title text NOT NULL,
  excerpt text NOT NULL,
  cover_image_url text,
  author_name text NOT NULL DEFAULT 'Mahesa Alghifari',
  author_role text NOT NULL DEFAULT 'Designer & Web Developer',
  read_time text NOT NULL DEFAULT '4 min read',
  body_blocks jsonb NOT NULL DEFAULT '[]'::jsonb,
  status text NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.insights
  ADD COLUMN IF NOT EXISTS author_name text NOT NULL DEFAULT 'Mahesa Alghifari',
  ADD COLUMN IF NOT EXISTS author_role text NOT NULL DEFAULT 'Designer & Web Developer',
  ADD COLUMN IF NOT EXISTS read_time text NOT NULL DEFAULT '4 min read';

CREATE INDEX IF NOT EXISTS idx_insights_status_sort ON public.insights (status, sort_order);

DROP TRIGGER IF EXISTS trg_insights_updated_at ON public.insights;
CREATE TRIGGER trg_insights_updated_at
  BEFORE UPDATE ON public.insights
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 8. Contact inquiry leads
CREATE TABLE IF NOT EXISTS public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (length(trim(name)) > 0),
  email text NOT NULL CHECK (email ~* '^\S+@\S+\.\S+$'),
  phone text,
  company text NOT NULL CHECK (length(trim(company)) > 0),
  website text,
  service text NOT NULL CHECK (length(trim(service)) > 0),
  budget text,
  details text NOT NULL CHECK (length(trim(details)) > 0),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'archived')),
  admin_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.leads
  ADD COLUMN IF NOT EXISTS phone text;

CREATE INDEX IF NOT EXISTS idx_leads_status_created ON public.leads (status, created_at DESC);

DROP TRIGGER IF EXISTS trg_leads_updated_at ON public.leads;
CREATE TRIGGER trg_leads_updated_at
  BEFORE UPDATE ON public.leads
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 9. Enable Row Level Security on all 7 tables
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_contents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_study_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.insights ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- admin_users policies
DROP POLICY IF EXISTS "admin_users_select_self_or_admin" ON public.admin_users;
CREATE POLICY "admin_users_select_self_or_admin"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

-- site_settings policies
DROP POLICY IF EXISTS "site_settings_public_read" ON public.site_settings;
CREATE POLICY "site_settings_public_read"
  ON public.site_settings
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "site_settings_admin_insert" ON public.site_settings;
CREATE POLICY "site_settings_admin_insert"
  ON public.site_settings
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "site_settings_admin_update" ON public.site_settings;
CREATE POLICY "site_settings_admin_update"
  ON public.site_settings
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "site_settings_admin_delete" ON public.site_settings;
CREATE POLICY "site_settings_admin_delete"
  ON public.site_settings
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- page_contents policies
DROP POLICY IF EXISTS "page_contents_public_read" ON public.page_contents;
CREATE POLICY "page_contents_public_read"
  ON public.page_contents
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "page_contents_admin_insert" ON public.page_contents;
CREATE POLICY "page_contents_admin_insert"
  ON public.page_contents
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "page_contents_admin_update" ON public.page_contents;
CREATE POLICY "page_contents_admin_update"
  ON public.page_contents
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "page_contents_admin_delete" ON public.page_contents;
CREATE POLICY "page_contents_admin_delete"
  ON public.page_contents
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- projects policies
DROP POLICY IF EXISTS "projects_public_read_published" ON public.projects;
CREATE POLICY "projects_public_read_published"
  ON public.projects
  FOR SELECT
  TO anon, authenticated
  USING (status = 'published' OR public.is_admin());

DROP POLICY IF EXISTS "projects_admin_insert" ON public.projects;
CREATE POLICY "projects_admin_insert"
  ON public.projects
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "projects_admin_update" ON public.projects;
CREATE POLICY "projects_admin_update"
  ON public.projects
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "projects_admin_delete" ON public.projects;
CREATE POLICY "projects_admin_delete"
  ON public.projects
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- case_study_sections policies
DROP POLICY IF EXISTS "case_study_sections_public_read_published" ON public.case_study_sections;
CREATE POLICY "case_study_sections_public_read_published"
  ON public.case_study_sections
  FOR SELECT
  TO anon, authenticated
  USING (
    public.is_admin()
    OR EXISTS (
      SELECT 1
      FROM public.projects p
      WHERE p.id = project_id
        AND p.status = 'published'
    )
  );

DROP POLICY IF EXISTS "case_study_sections_admin_insert" ON public.case_study_sections;
CREATE POLICY "case_study_sections_admin_insert"
  ON public.case_study_sections
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "case_study_sections_admin_update" ON public.case_study_sections;
CREATE POLICY "case_study_sections_admin_update"
  ON public.case_study_sections
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "case_study_sections_admin_delete" ON public.case_study_sections;
CREATE POLICY "case_study_sections_admin_delete"
  ON public.case_study_sections
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- insights policies
DROP POLICY IF EXISTS "insights_public_read_published" ON public.insights;
CREATE POLICY "insights_public_read_published"
  ON public.insights
  FOR SELECT
  TO anon, authenticated
  USING (status = 'published' OR public.is_admin());

DROP POLICY IF EXISTS "insights_admin_insert" ON public.insights;
CREATE POLICY "insights_admin_insert"
  ON public.insights
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "insights_admin_update" ON public.insights;
CREATE POLICY "insights_admin_update"
  ON public.insights
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "insights_admin_delete" ON public.insights;
CREATE POLICY "insights_admin_delete"
  ON public.insights
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- leads policies
DROP POLICY IF EXISTS "leads_public_insert" ON public.leads;
CREATE POLICY "leads_public_insert"
  ON public.leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'new' AND admin_notes IS NULL);

DROP POLICY IF EXISTS "leads_admin_select" ON public.leads;
CREATE POLICY "leads_admin_select"
  ON public.leads
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "leads_admin_update" ON public.leads;
CREATE POLICY "leads_admin_update"
  ON public.leads
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "leads_admin_delete" ON public.leads;
CREATE POLICY "leads_admin_delete"
  ON public.leads
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- 10. Explicit Table & Schema Privileges (Supabase anon + authenticated)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;

GRANT SELECT ON public.site_settings TO anon, authenticated;
GRANT SELECT ON public.page_contents TO anon, authenticated;
GRANT SELECT ON public.projects TO anon, authenticated;
GRANT SELECT ON public.case_study_sections TO anon, authenticated;
GRANT SELECT ON public.insights TO anon, authenticated;
GRANT INSERT ON public.leads TO anon, authenticated;

GRANT SELECT ON public.admin_users TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_settings TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.page_contents TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.case_study_sections TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.insights TO authenticated;
GRANT SELECT, UPDATE, DELETE ON public.leads TO authenticated;

-- 11. Storage Bucket `media` & RLS Policies
INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "media_public_read" ON storage.objects;
CREATE POLICY "media_public_read"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'media');

DROP POLICY IF EXISTS "media_admin_insert" ON storage.objects;
CREATE POLICY "media_admin_insert"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'media' AND public.is_admin());

DROP POLICY IF EXISTS "media_admin_update" ON storage.objects;
CREATE POLICY "media_admin_update"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'media' AND public.is_admin())
  WITH CHECK (bucket_id = 'media' AND public.is_admin());

DROP POLICY IF EXISTS "media_admin_delete" ON storage.objects;
CREATE POLICY "media_admin_delete"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'media' AND public.is_admin());

-- 12. Clean Seed for Mahesa Alghifari site_settings (id = 1)
-- No legacy Dexs projects/insights seeded here; upload your own projects via /admin/projects.
INSERT INTO public.site_settings (
  id,
  site_name,
  tagline,
  contact_email,
  whatsapp_number,
  whatsapp_message,
  response_time_text,
  copyright_start_year,
  work_disclaimer,
  nav_links,
  footer_services,
  footer_company,
  social_links,
  legal_links,
  robots_index
)
VALUES (
  1,
  'Mahesa Alghifari',
  'Detail-oriented Designer & Web Developer crafting visual communication, intuitive UI/UX systems, and functional web solutions.',
  'mahesawork.19@gmail.com',
  '6287767279345',
  'Hello Mahesa, I would like to discuss a project.',
  'Within 1x24 hours.',
  2025,
  '',
  '[{"label":"Work","to":"/#work"}]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  '[{"label":"Instagram","href":"https://www.instagram.com/mahesaal19"},{"label":"LinkedIn","href":"https://www.linkedin.com/in/mahesaalghifari/"},{"label":"GitHub","href":"https://github.com/MahesaAlghifari"}]'::jsonb,
  '[]'::jsonb,
  true
)
ON CONFLICT (id) DO UPDATE SET
  site_name = EXCLUDED.site_name,
  tagline = EXCLUDED.tagline,
  contact_email = EXCLUDED.contact_email,
  whatsapp_number = EXCLUDED.whatsapp_number,
  whatsapp_message = EXCLUDED.whatsapp_message,
  response_time_text = EXCLUDED.response_time_text,
  copyright_start_year = EXCLUDED.copyright_start_year,
  work_disclaimer = EXCLUDED.work_disclaimer,
  nav_links = EXCLUDED.nav_links,
  footer_services = EXCLUDED.footer_services,
  footer_company = EXCLUDED.footer_company,
  social_links = EXCLUDED.social_links,
  legal_links = EXCLUDED.legal_links,
  robots_index = EXCLUDED.robots_index,
  updated_at = now();

-- -----------------------------------------------------------------------------
-- POST-SETUP ADMIN REGISTRATION (Jalankan setelah membuat user di Auth -> Users)
-- Ganti <USER_UUID_DARI_AUTH_USERS> dengan UID user Anda, lalu jalankan di SQL Editor:
--
-- INSERT INTO public.admin_users (user_id, email, role)
-- VALUES ('<USER_UUID_DARI_AUTH_USERS>', 'mahesawork.19@gmail.com', 'admin')
-- ON CONFLICT (user_id) DO NOTHING;
-- -----------------------------------------------------------------------------
