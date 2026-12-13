export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      admin_users: {
        Row: {
          user_id: string
          email: string
          role: string
          created_at: string
        }
        Insert: {
          user_id: string
          email: string
          role?: string
          created_at?: string
        }
        Update: {
          user_id?: string
          email?: string
          role?: string
          created_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          id: number
          site_name: string
          tagline: string
          contact_email: string
          whatsapp_number: string
          whatsapp_message: string
          response_time_text: string
          copyright_start_year: number
          work_disclaimer: string
          nav_links: Json
          footer_services: Json
          footer_company: Json
          social_links: Json
          legal_links: Json
          robots_index: boolean
          updated_at: string
        }
        Insert: {
          id?: number
          site_name: string
          tagline: string
          contact_email: string
          whatsapp_number?: string
          whatsapp_message?: string
          response_time_text: string
          copyright_start_year?: number
          work_disclaimer: string
          nav_links?: Json
          footer_services?: Json
          footer_company?: Json
          social_links?: Json
          legal_links?: Json
          robots_index?: boolean
          updated_at?: string
        }
        Update: {
          id?: number
          site_name?: string
          tagline?: string
          contact_email?: string
          whatsapp_number?: string
          whatsapp_message?: string
          response_time_text?: string
          copyright_start_year?: number
          work_disclaimer?: string
          nav_links?: Json
          footer_services?: Json
          footer_company?: Json
          social_links?: Json
          legal_links?: Json
          robots_index?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          id: string
          slug: string
          name: string
          industry: string
          category: 'Web Development' | 'Performance Marketing' | 'Digital Experience'
          discipline?: 'Design' | 'Web Development' | 'Photography' | null
          services: string
          overview: string
          tone: 'visual-blue' | 'visual-cream' | 'visual-navy' | 'visual-violet'
          mockup_style:
            | 'none'
            | 'slate-macbook'
            | 'studio-glass'
            | 'volcanic-laptop'
            | 'neon-tablet'
            | 'graphite-laptop'
          mockup_backdrop_text?: string | null
          mockup_backdrop_left?: string | null
          mockup_backdrop_right?: string | null
          mockup_fit?: string | null
          cover_image_url: string | null
          scope_label: string | null
          overview_title: string | null
          overview_image_url: string | null
          client_name: string | null
          timeline: string | null
          live_url: string | null
          repo_url: string | null
          stack_keys: Json
          gallery_images: Json
          metrics: Json
          is_fictional: boolean
          is_featured_home: boolean
          status: 'draft' | 'published' | 'archived'
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          slug: string
          name: string
          industry: string
          category: 'Web Development' | 'Performance Marketing' | 'Digital Experience'
          discipline?: 'Design' | 'Web Development' | 'Photography' | null
          services: string
          overview: string
          tone?: 'visual-blue' | 'visual-cream' | 'visual-navy' | 'visual-violet'
          mockup_style?:
            | 'none'
            | 'slate-macbook'
            | 'studio-glass'
            | 'volcanic-laptop'
            | 'neon-tablet'
            | 'graphite-laptop'
          mockup_backdrop_text?: string | null
          mockup_backdrop_left?: string | null
          mockup_backdrop_right?: string | null
          mockup_fit?: string | null
          cover_image_url?: string | null
          scope_label?: string | null
          overview_title?: string | null
          overview_image_url?: string | null
          client_name?: string | null
          timeline?: string | null
          live_url?: string | null
          repo_url?: string | null
          stack_keys?: Json
          gallery_images?: Json
          metrics?: Json
          is_fictional?: boolean
          is_featured_home?: boolean
          status?: 'draft' | 'published' | 'archived'
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          slug?: string
          name?: string
          industry?: string
          category?: 'Web Development' | 'Performance Marketing' | 'Digital Experience'
          discipline?: 'Design' | 'Web Development' | 'Photography' | null
          services?: string
          overview?: string
          tone?: 'visual-blue' | 'visual-cream' | 'visual-navy' | 'visual-violet'
          mockup_style?:
            | 'none'
            | 'slate-macbook'
            | 'studio-glass'
            | 'volcanic-laptop'
            | 'neon-tablet'
            | 'graphite-laptop'
          mockup_backdrop_text?: string | null
          mockup_backdrop_left?: string | null
          mockup_backdrop_right?: string | null
          mockup_fit?: string | null
          cover_image_url?: string | null
          scope_label?: string | null
          overview_title?: string | null
          overview_image_url?: string | null
          client_name?: string | null
          timeline?: string | null
          live_url?: string | null
          repo_url?: string | null
          stack_keys?: Json
          gallery_images?: Json
          metrics?: Json
          is_fictional?: boolean
          is_featured_home?: boolean
          status?: 'draft' | 'published' | 'archived'
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      case_study_sections: {
        Row: {
          id: string
          project_id: string
          section_key: string
          section_label: string
          heading: string
          short_summary: string | null
          text: string
          deliverables: Json
          images: Json
          is_notice: boolean
          sort_order: number
        }
        Insert: {
          id?: string
          project_id: string
          section_key: string
          section_label: string
          heading: string
          short_summary?: string | null
          text: string
          deliverables?: Json
          images?: Json
          is_notice?: boolean
          sort_order?: number
        }
        Update: {
          id?: string
          project_id?: string
          section_key?: string
          section_label?: string
          heading?: string
          short_summary?: string | null
          text?: string
          deliverables?: Json
          images?: Json
          is_notice?: boolean
          sort_order?: number
        }
        Relationships: []
      }
      partner_logos: {
        Row: {
          id: string
          slug: string
          name: string
          short_label: string
          shape: 'square' | 'wide'
          image_url: string
          dark_image_url: string | null
          sort_order: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          slug: string
          name: string
          short_label: string
          shape?: 'square' | 'wide'
          image_url: string
          dark_image_url?: string | null
          sort_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          slug?: string
          name?: string
          short_label?: string
          shape?: 'square' | 'wide'
          image_url?: string
          dark_image_url?: string | null
          sort_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      certifications: {
        Row: {
          id: string
          title: string
          issuer: string
          period: string
          location: string
          summary: string
          image_url: string
          sort_order: number
          is_published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          issuer: string
          period: string
          location: string
          summary: string
          image_url: string
          sort_order?: number
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          issuer?: string
          period?: string
          location?: string
          summary?: string
          image_url?: string
          sort_order?: number
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      portfolio_sections: {
        Row: {
          section_key:
            | 'about_snapshot'
            | 'work_experience'
            | 'project_experience'
            | 'awards'
            | 'education_org'
            | 'core_skills'
            | 'disciplines'
            | 'manifesto'
          data: Json
          updated_at: string
        }
        Insert: {
          section_key:
            | 'about_snapshot'
            | 'work_experience'
            | 'project_experience'
            | 'awards'
            | 'education_org'
            | 'core_skills'
            | 'disciplines'
            | 'manifesto'
          data: Json
          updated_at?: string
        }
        Update: {
          section_key?:
            | 'about_snapshot'
            | 'work_experience'
            | 'project_experience'
            | 'awards'
            | 'education_org'
            | 'core_skills'
            | 'disciplines'
            | 'manifesto'
          data?: Json
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
    }
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
