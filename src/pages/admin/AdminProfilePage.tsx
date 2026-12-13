import { type FormEvent, useEffect, useState } from 'react'
import { usePageMeta } from '@/hooks/usePageMeta'
import {
  deleteCertification,
  listAllCertifications,
  saveCertification,
  seedDefaultCertifications,
} from '@/services/adminService'
import type { CertificationInput, CertificationRecord } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import {
  ADMIN_CARD_CLASS,
  ADMIN_INPUT_CLASS,
  ADMIN_PILL_BTN_PRIMARY,
  ADMIN_PILL_BTN_SECONDARY,
  ADMIN_TEXTAREA_CLASS,
  AdminIcon,
  AdminImageField,
  AdminNotice,
  TwoStepDeleteButton,
} from '@/components/admin/AdminUi'

type ProfileTabId = 'certifications' | 'cv-sections'

function emptyCertForm(nextSort: number): CertificationInput {
  return {
    title: '',
    issuer: '',
    period: '',
    location: 'Online',
    summary: '',
    imageUrl: '',
    sortOrder: nextSort,
    isPublished: true,
  }
}

function certToForm(item: CertificationRecord): CertificationInput {
  return {
    id: item.id,
    title: item.title,
    issuer: item.issuer,
    period: item.period,
    location: item.location,
    summary: item.summary,
    imageUrl: item.imageUrl,
    sortOrder: item.sortOrder,
    isPublished: item.isPublished,
  }
}

export default function AdminProfilePage() {
  usePageMeta('Profile & CV | Admin | Mahesa Alghifari', undefined, { noIndex: true })

  const [activeTab, setActiveTab] = useState<ProfileTabId>('certifications')
  const [certs, setCerts] = useState<CertificationRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [seeding, setSeeding] = useState(false)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState<CertificationInput>(() => emptyCertForm(1))
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  async function refreshCerts() {
    setLoading(true)
    try {
      const list = await listAllCertifications()
      setCerts(list)
    } catch (err) {
      setNotice({ type: 'error', message: err instanceof Error ? err.message : 'Failed to load certifications.' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void refreshCerts()
  }, [])

  function openCreate() {
    setForm(emptyCertForm(certs.length + 1))
    setEditing(true)
    setNotice(null)
  }

  function openEdit(item: CertificationRecord) {
    setForm(certToForm(item))
    setEditing(true)
    setNotice(null)
  }

  async function handleSeedDefaults() {
    setSeeding(true)
    setNotice(null)
    try {
      const seeded = await seedDefaultCertifications()
      setCerts(seeded)
      setNotice({ type: 'success', message: `Imported ${seeded.length} default certifications.` })
    } catch (err) {
      setNotice({ type: 'error', message: err instanceof Error ? err.message : 'Failed to import certifications.' })
    } finally {
      setSeeding(false)
    }
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!form.title.trim() || !form.issuer.trim()) {
      setNotice({ type: 'error', message: 'Title and Issuer are required.' })
      return
    }
    if (!form.imageUrl.trim()) {
      setNotice({ type: 'error', message: 'Certificate image is required.' })
      return
    }

    setSaving(true)
    setNotice(null)
    try {
      const saved = await saveCertification(form)
      await refreshCerts()
      setEditing(false)
      setNotice({ type: 'success', message: `Saved "${saved.title}".` })
    } catch (err) {
      setNotice({ type: 'error', message: err instanceof Error ? err.message : 'Failed to save certification.' })
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(item: CertificationRecord) {
    setNotice(null)
    try {
      await deleteCertification(item.id)
      setCerts((prev) => prev.filter((x) => x.id !== item.id))
      setNotice({ type: 'success', message: `Deleted "${item.title}".` })
    } catch (err) {
      setNotice({ type: 'error', message: err instanceof Error ? err.message : 'Failed to delete certification.' })
    }
  }

  return (
    <div className="space-y-6">
      <div className={`${ADMIN_CARD_CLASS} flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6`}>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Profile & CV modules">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'certifications'}
            onClick={() => {
              setEditing(false)
              setActiveTab('certifications')
            }}
            className={`inline-flex min-h-11 items-center rounded-full px-4 text-xs font-semibold transition ${
              activeTab === 'certifications' ? 'bg-navy text-white' : 'bg-ice text-slate hover:text-navy'
            }`}
          >
            Certifications &amp; Training ({certs.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cv-sections'}
            onClick={() => {
              setEditing(false)
              setActiveTab('cv-sections')
            }}
            className={`inline-flex min-h-11 items-center rounded-full px-4 text-xs font-semibold transition ${
              activeTab === 'cv-sections' ? 'bg-navy text-white' : 'bg-ice text-slate hover:text-navy'
            }`}
          >
            CV &amp; Profile Sections (Phase 2)
          </button>
        </div>

        {activeTab === 'certifications' && !editing && (
          <div className="flex flex-wrap items-center gap-2.5">
            {certs.length === 0 && (
              <button
                type="button"
                disabled={seeding || loading}
                onClick={() => void handleSeedDefaults()}
                className={ADMIN_PILL_BTN_SECONDARY}
              >
                {seeding ? 'Importing...' : 'Import Current Certifications'}
              </button>
            )}
            <button type="button" onClick={openCreate} className={ADMIN_PILL_BTN_PRIMARY}>
              + Add Certification
            </button>
          </div>
        )}
      </div>

      {notice && <AdminNotice type={notice.type} message={notice.message} onDismiss={() => setNotice(null)} />}

      {activeTab === 'cv-sections' ? (
        <section className={`${ADMIN_CARD_CLASS} space-y-4 p-6 sm:p-8`}>
          <span className="inline-flex rounded-full bg-soft px-3 py-1 text-[11px] font-semibold text-blue">
            Schema Ready · public.portfolio_sections
          </span>
          <h2 className="font-display text-lg font-bold text-navy">
            Modular About, Work Experience, Awards &amp; Skills (Phase 2)
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-slate">
            The database table <code className="text-navy">public.portfolio_sections</code> is already provisioned in{' '}
            <code className="text-navy">supabase/schema_mahesa.sql</code> for editing bio, work timeline, project experience, awards, education, and skills in Phase 2.
          </p>
        </section>
      ) : editing ? (
        <form onSubmit={handleSave} className={`${ADMIN_CARD_CLASS} space-y-6 p-6 sm:p-8`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/60 pb-4">
            <h2 className="font-display text-lg font-bold text-navy">
              {form.id ? `Edit Certificate: ${form.title}` : 'Add New Certification'}
            </h2>
            <button type="button" onClick={() => setEditing(false)} className={ADMIN_PILL_BTN_SECONDARY}>
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2 sm:col-span-2">
              <label htmlFor="cert-title" className="text-xs font-semibold text-navy">
                Certification / Training Title <span className="text-danger">*</span>
              </label>
              <input
                id="cert-title"
                required
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g. Junior Web Developer (BNSP)"
                className={ADMIN_INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="cert-issuer" className="text-xs font-semibold text-navy">
                Issuer / Institution <span className="text-danger">*</span>
              </label>
              <input
                id="cert-issuer"
                required
                value={form.issuer}
                onChange={(e) => setForm((p) => ({ ...p, issuer: e.target.value }))}
                placeholder="e.g. BPPTIK Cikarang"
                className={ADMIN_INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="cert-period" className="text-xs font-semibold text-navy">
                Period <span className="text-danger">*</span>
              </label>
              <input
                id="cert-period"
                required
                value={form.period}
                onChange={(e) => setForm((p) => ({ ...p, period: e.target.value }))}
                placeholder="e.g. Dec 2024"
                className={ADMIN_INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="cert-location" className="text-xs font-semibold text-navy">
                Location
              </label>
              <input
                id="cert-location"
                value={form.location}
                onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                placeholder="e.g. Online or Bekasi"
                className={ADMIN_INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="cert-sort" className="text-xs font-semibold text-navy">
                Sort Order
              </label>
              <input
                id="cert-sort"
                type="number"
                value={form.sortOrder}
                onChange={(e) => setForm((p) => ({ ...p, sortOrder: Number(e.target.value) || 0 }))}
                className={ADMIN_INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-2 sm:col-span-2">
              <label htmlFor="cert-summary" className="text-xs font-semibold text-navy">
                Summary <span className="text-danger">*</span>
              </label>
              <textarea
                id="cert-summary"
                required
                rows={3}
                value={form.summary}
                onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
                placeholder="Short summary of competencies or deliverables..."
                className={ADMIN_TEXTAREA_CLASS}
              />
            </div>
          </div>

          <AdminImageField
            id="cert-image"
            label="Certificate Scan / Image *"
            value={form.imageUrl || null}
            folder="certificates"
            defaultAspect="16:10"
            showUrlInput
            onChange={(url) => setForm((p) => ({ ...p, imageUrl: url ?? '' }))}
          />

          <div className="rounded-xl border border-line/60 bg-ice/50 p-4">
            <label className="inline-flex min-h-10 cursor-pointer items-center gap-3 text-sm font-semibold text-navy">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm((p) => ({ ...p, isPublished: e.target.checked }))}
                className="h-4 w-4 accent-blue"
              />
              Publish on public /about page
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-5">
            <button type="button" onClick={() => setEditing(false)} className={ADMIN_PILL_BTN_SECONDARY}>
              Cancel
            </button>
            <button type="submit" disabled={saving} className={ADMIN_PILL_BTN_PRIMARY}>
              <span>{saving ? 'Saving...' : form.id ? 'Save Certificate Changes' : 'Create Certificate'}</span>
            </button>
          </div>
        </form>
      ) : loading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3" aria-busy="true">
          {[0, 1, 2].map((n) => (
            <div key={n} className="h-72 rounded-2xl bg-white" />
          ))}
        </div>
      ) : certs.length === 0 ? (
        <div className={`${ADMIN_CARD_CLASS} flex flex-col items-center gap-4 p-10 text-center`}>
          <p className="text-sm text-slate">
            No certifications stored in Supabase yet. /about currently shows the 3 built-in certifications with placeholder frames.
          </p>
          <button
            type="button"
            disabled={seeding}
            onClick={() => void handleSeedDefaults()}
            className={ADMIN_PILL_BTN_PRIMARY}
          >
            {seeding ? 'Importing...' : 'Import Current Certifications'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {certs.map((cert, idx) => (
            <article key={cert.id} className={`${ADMIN_CARD_CLASS} flex flex-col justify-between overflow-hidden`}>
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-line/60 bg-ice">
                  <img
                    src={resolveMediaUrl(cert.imageUrl)}
                    alt={`${cert.title} · ${cert.issuer}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="space-y-2 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-soft px-2.5 py-0.5 text-[11px] font-semibold text-blue">
                      {String(idx + 1).padStart(2, '0')} · {cert.period}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        cert.isPublished ? 'bg-emerald-50 text-emerald-800' : 'bg-ice text-slate'
                      }`}
                    >
                      {cert.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-navy">{cert.title}</h3>
                  <p className="text-xs font-medium text-blue">
                    {cert.issuer} · {cert.location}
                  </p>
                  <p className="line-clamp-3 text-xs leading-relaxed text-slate">{cert.summary}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line/60 px-5 py-3.5">
                <button type="button" onClick={() => openEdit(cert)} className={ADMIN_PILL_BTN_SECONDARY}>
                  <AdminIcon name="edit" />
                  <span>Edit</span>
                </button>
                <TwoStepDeleteButton
                  ariaLabel={`Delete ${cert.title}`}
                  onConfirm={() => handleDelete(cert)}
                />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
