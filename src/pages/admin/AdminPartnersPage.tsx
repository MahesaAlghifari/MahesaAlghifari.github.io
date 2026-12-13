import { type FormEvent, useEffect, useState } from 'react'
import { usePageMeta } from '@/hooks/usePageMeta'
import {
  deletePartnerLogo,
  listAllPartnerLogos,
  reorderPartnerLogos,
  savePartnerLogo,
  seedDefaultPartnerLogos,
} from '@/services/adminService'
import type { PartnerLogoInput, PartnerLogoRecord, PartnerLogoShape } from '@/types'
import { resolveMediaUrl } from '@/utils/mediaUrl'
import {
  ADMIN_CARD_CLASS,
  ADMIN_INPUT_CLASS,
  ADMIN_PILL_BTN_PRIMARY,
  ADMIN_PILL_BTN_SECONDARY,
  AdminIcon,
  AdminImageField,
  AdminNotice,
  AdminOptionCardGroup,
  slugifyText,
  TwoStepDeleteButton,
} from '@/components/admin/AdminUi'

function emptyLogoForm(nextSort: number): PartnerLogoInput {
  return {
    slug: '',
    name: '',
    shortLabel: '',
    shape: 'square',
    imageUrl: '',
    darkImageUrl: null,
    sortOrder: nextSort,
    isActive: true,
  }
}

function logoToForm(item: PartnerLogoRecord): PartnerLogoInput {
  return {
    id: item.id,
    slug: item.slug,
    name: item.name,
    shortLabel: item.shortLabel,
    shape: item.shape,
    imageUrl: item.imageUrl,
    darkImageUrl: item.darkImageUrl,
    sortOrder: item.sortOrder,
    isActive: item.isActive,
  }
}

export default function AdminPartnersPage() {
  usePageMeta('Partner Logos | Admin | Mahesa Alghifari', undefined, { noIndex: true })

  const [logos, setLogos] = useState<PartnerLogoRecord[]>([])
  const [shapeFilter, setShapeFilter] = useState<'all' | PartnerLogoShape>('all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [seeding, setSeeding] = useState(false)
  const [reordering, setReordering] = useState(false)
  const [editing, setEditing] = useState(false)
  const [slugManual, setSlugManual] = useState(false)
  const [form, setForm] = useState<PartnerLogoInput>(() => emptyLogoForm(1))
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  async function refreshLogos() {
    setLoading(true)
    try {
      const list = await listAllPartnerLogos()
      setLogos(list)
    } catch (err) {
      setNotice({ type: 'error', message: err instanceof Error ? err.message : 'Failed to load partner logos.' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void refreshLogos()
  }, [])

  function openCreate() {
    setForm(emptyLogoForm(logos.length + 1))
    setSlugManual(false)
    setEditing(true)
    setNotice(null)
  }

  function openEdit(item: PartnerLogoRecord) {
    setForm(logoToForm(item))
    setSlugManual(true)
    setEditing(true)
    setNotice(null)
  }

  async function handleSeedDefaults() {
    setSeeding(true)
    setNotice(null)
    try {
      const seeded = await seedDefaultPartnerLogos()
      setLogos(seeded)
      setNotice({ type: 'success', message: `Imported ${seeded.length} default partner logos.` })
    } catch (err) {
      setNotice({ type: 'error', message: err instanceof Error ? err.message : 'Failed to import default logos.' })
    } finally {
      setSeeding(false)
    }
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!form.name.trim()) {
      setNotice({ type: 'error', message: 'Partner name is required.' })
      return
    }
    if (!form.imageUrl.trim()) {
      setNotice({ type: 'error', message: 'Primary logo image is required.' })
      return
    }

    setSaving(true)
    setNotice(null)
    try {
      const saved = await savePartnerLogo({
        ...form,
        slug: form.slug.trim() || slugifyText(form.name),
        shortLabel: form.shortLabel.trim() || form.name.trim(),
      })
      await refreshLogos()
      setEditing(false)
      setNotice({ type: 'success', message: `Saved "${saved.name}".` })
    } catch (err) {
      setNotice({ type: 'error', message: err instanceof Error ? err.message : 'Failed to save partner logo.' })
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(item: PartnerLogoRecord) {
    setNotice(null)
    try {
      await deletePartnerLogo(item.id)
      setLogos((prev) => prev.filter((x) => x.id !== item.id))
      setNotice({ type: 'success', message: `Deleted "${item.name}".` })
    } catch (err) {
      setNotice({ type: 'error', message: err instanceof Error ? err.message : 'Failed to delete logo.' })
    }
  }

  async function handleMoveOrder(index: number, direction: -1 | 1) {
    const targetIndex = index + direction
    if (targetIndex < 0 || targetIndex >= logos.length || reordering) return

    const nextList = [...logos]
    const [moved] = nextList.splice(index, 1)
    nextList.splice(targetIndex, 0, moved)

    setReordering(true)
    setLogos(nextList.map((item, idx) => ({ ...item, sortOrder: idx + 1 })))
    try {
      await reorderPartnerLogos(nextList.map((item) => item.id))
      setNotice({ type: 'success', message: `Updated order for "${moved.name}".` })
    } catch (err) {
      setNotice({ type: 'error', message: err instanceof Error ? err.message : 'Failed to reorder logos.' })
      await refreshLogos()
    } finally {
      setReordering(false)
    }
  }

  const filteredLogos = logos.filter((item) => {
    if (shapeFilter !== 'all' && item.shape !== shapeFilter) return false
    if (!search.trim()) return true
    const q = search.toLowerCase()
    return (
      item.name.toLowerCase().includes(q) ||
      item.shortLabel.toLowerCase().includes(q) ||
      item.slug.toLowerCase().includes(q)
    )
  })

  if (editing) {
    return (
      <div className="space-y-6">
        <div className={`${ADMIN_CARD_CLASS} flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6`}>
          <button type="button" onClick={() => setEditing(false)} className={ADMIN_PILL_BTN_SECONDARY}>
            <AdminIcon name="back" />
            <span>Back to Partner Logos</span>
          </button>
          <span className="inline-flex rounded-full bg-soft px-3 py-1 text-xs font-semibold text-blue">
            {form.id ? `Editing: ${form.name}` : 'New Partner Logo'}
          </span>
        </div>

        {notice && <AdminNotice type={notice.type} message={notice.message} onDismiss={() => setNotice(null)} />}

        <form onSubmit={handleSave} className={`${ADMIN_CARD_CLASS} space-y-6 p-6 sm:p-8`}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="partner-name" className="text-xs font-semibold text-navy">
                Partner / Institution Name <span className="text-danger">*</span>
              </label>
              <input
                id="partner-name"
                required
                value={form.name}
                onChange={(e) => {
                  const nextName = e.target.value
                  setForm((p) => ({
                    ...p,
                    name: nextName,
                    ...(!slugManual && !p.id ? { slug: slugifyText(nextName) } : {}),
                  }))
                }}
                placeholder="e.g. Pertamina Patra Niaga"
                className={ADMIN_INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="partner-short" className="text-xs font-semibold text-navy">
                Short Label
              </label>
              <input
                id="partner-short"
                value={form.shortLabel}
                onChange={(e) => setForm((p) => ({ ...p, shortLabel: e.target.value }))}
                placeholder="e.g. Pertamina"
                className={ADMIN_INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="partner-slug" className="text-xs font-semibold text-navy">
                Slug ID
              </label>
              <input
                id="partner-slug"
                value={form.slug}
                onChange={(e) => {
                  setSlugManual(true)
                  setForm((p) => ({ ...p, slug: e.target.value }))
                }}
                placeholder="pertamina-patra-niaga"
                className={ADMIN_INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="partner-sort" className="text-xs font-semibold text-navy">
                Sort Order
              </label>
              <input
                id="partner-sort"
                type="number"
                value={form.sortOrder}
                onChange={(e) => setForm((p) => ({ ...p, sortOrder: Number(e.target.value) || 0 }))}
                className={ADMIN_INPUT_CLASS}
              />
            </div>
          </div>

          <AdminOptionCardGroup
            label="Logo Aspect Shape (Controls 2-Row Grouping: 2 Square · 3 Wide · 2 Square)"
            columns={2}
            value={form.shape}
            onChange={(shape) => setForm((p) => ({ ...p, shape }))}
            options={[
              { value: 'square', title: 'Square / Emblem', subtitle: 'Placed in outer 2-logo flanks' },
              { value: 'wide', title: 'Wide / Horizontal', subtitle: 'Placed in wider 3-logo center columns' },
            ]}
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <AdminImageField
              id="partner-primary-img"
              label="Primary Logo (Light Background) *"
              value={form.imageUrl || null}
              folder="partners"
              defaultAspect="free"
              showUrlInput
              onChange={(url) => setForm((p) => ({ ...p, imageUrl: url ?? '' }))}
            />

            <AdminImageField
              id="partner-dark-img"
              label="Dark Mode Variant (Optional — for dark canvas #08090C)"
              value={form.darkImageUrl ?? null}
              folder="partners"
              defaultAspect="free"
              showUrlInput
              onChange={(url) => setForm((p) => ({ ...p, darkImageUrl: url }))}
            />
          </div>

          {form.imageUrl && (
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-line/60 bg-ice/50 p-4 sm:grid-cols-2">
              <div className="space-y-2 rounded-xl bg-[#F4F8FD] p-5 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate">Light Mode Preview</p>
                <div className="mx-auto flex h-14 max-w-[200px] items-center justify-center">
                  <img
                    src={resolveMediaUrl(form.imageUrl)}
                    alt={`${form.name || 'Partner'} light preview`}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
              <div className="space-y-2 rounded-xl bg-[#08090C] p-5 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Dark Mode Preview</p>
                <div className="mx-auto flex h-14 max-w-[200px] items-center justify-center">
                  <img
                    src={resolveMediaUrl(form.darkImageUrl || form.imageUrl)}
                    alt={`${form.name || 'Partner'} dark preview`}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="rounded-xl border border-line/60 bg-ice/50 p-4">
            <label className="inline-flex min-h-10 cursor-pointer items-center gap-3 text-sm font-semibold text-navy">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
                className="h-4 w-4 accent-blue"
              />
              Show this logo on public Home (/) and /work
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-5">
            <button type="button" onClick={() => setEditing(false)} className={ADMIN_PILL_BTN_SECONDARY}>
              Cancel
            </button>
            <button type="submit" disabled={saving} className={ADMIN_PILL_BTN_PRIMARY}>
              <span>{saving ? 'Saving...' : form.id ? 'Save Logo Changes' : 'Create Partner Logo'}</span>
            </button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className={`${ADMIN_CARD_CLASS} flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6`}>
        <div>
          <p className="text-sm font-semibold text-navy">Partner &amp; Institution Logos</p>
          <p className="mt-0.5 text-xs text-slate">
            Manages the 2-row strip on Home &amp; /work. Empty DB safely falls back to the 14 built-in logos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {logos.length === 0 && (
            <button
              type="button"
              disabled={seeding || loading}
              onClick={() => void handleSeedDefaults()}
              className={ADMIN_PILL_BTN_SECONDARY}
            >
              {seeding ? 'Importing...' : 'Import Current 14 Logos'}
            </button>
          )}
          <button type="button" onClick={openCreate} className={ADMIN_PILL_BTN_PRIMARY}>
            + Add Partner Logo
          </button>
        </div>
      </div>

      {notice && <AdminNotice type={notice.type} message={notice.message} onDismiss={() => setNotice(null)} />}

      <div className={`${ADMIN_CARD_CLASS} flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between`}>
        <div className="relative w-full lg:max-w-sm">
          <label htmlFor="partners-search" className="sr-only">
            Search partner logos
          </label>
          <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-slate">
            <AdminIcon name="search" />
          </span>
          <input
            id="partners-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search partner name or slug..."
            className="min-h-11 w-full rounded-full border border-line/80 bg-ice/60 py-2.5 pr-4 pl-10 text-base transition focus:border-blue focus:bg-white lg:text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter partner logos by shape">
          {(['all', 'square', 'wide'] as const).map((shape) => {
            const active = shapeFilter === shape
            return (
              <button
                key={shape}
                type="button"
                aria-pressed={active}
                onClick={() => setShapeFilter(shape)}
                className={`inline-flex min-h-11 items-center rounded-full px-4 text-xs font-semibold capitalize transition ${
                  active ? 'bg-blue text-white shadow-xs' : 'bg-ice text-slate hover:bg-soft/60 hover:text-navy'
                }`}
              >
                {shape}
              </button>
            )
          })}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3" aria-busy="true">
          {[0, 1, 2].map((n) => (
            <div key={n} className="h-60 rounded-2xl bg-white" />
          ))}
        </div>
      ) : filteredLogos.length === 0 ? (
        <div className={`${ADMIN_CARD_CLASS} flex flex-col items-center gap-4 p-10 text-center`}>
          <p className="text-sm text-slate">
            {logos.length === 0
              ? 'No custom partner logos in Supabase yet. Public pages are currently using the 14 built-in fallback logos.'
              : 'No partner logos match this filter.'}
          </p>
          {logos.length === 0 && (
            <button
              type="button"
              disabled={seeding}
              onClick={() => void handleSeedDefaults()}
              className={ADMIN_PILL_BTN_PRIMARY}
            >
              {seeding ? 'Importing...' : 'Import Current 14 Logos'}
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredLogos.map((item) => {
            const globalIndex = logos.findIndex((x) => x.id === item.id)
            return (
              <article key={item.id} className={`${ADMIN_CARD_CLASS} flex flex-col justify-between overflow-hidden`}>
                <div>
                  <div className="grid grid-cols-2 border-b border-line/60">
                    <div className="flex h-28 items-center justify-center bg-[#F4F8FD] p-4" title="Light background">
                      <img
                        src={resolveMediaUrl(item.imageUrl)}
                        alt={`${item.name} light`}
                        loading="lazy"
                        className="max-h-16 w-full object-contain"
                      />
                    </div>
                    <div className="flex h-28 items-center justify-center bg-[#08090C] p-4" title="Dark background">
                      <img
                        src={resolveMediaUrl(item.darkImageUrl || item.imageUrl)}
                        alt={`${item.name} dark`}
                        loading="lazy"
                        className="max-h-16 w-full object-contain"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-soft px-2.5 py-0.5 text-[11px] font-semibold text-blue capitalize">
                          {item.shape}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            item.isActive ? 'bg-emerald-50 text-emerald-800' : 'bg-ice text-slate'
                          }`}
                        >
                          {item.isActive ? 'Active' : 'Hidden'}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-slate">#{item.sortOrder}</span>
                    </div>

                    <h2 className="truncate font-display text-base font-bold text-navy">{item.name}</h2>
                    <p className="truncate text-xs text-slate">
                      Slug: {item.slug} · {item.darkImageUrl ? 'Custom dark SVG/WebP' : 'Shared logo asset'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line/60 px-5 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={globalIndex <= 0 || reordering}
                      onClick={() => void handleMoveOrder(globalIndex, -1)}
                      aria-label={`Move ${item.name} up`}
                      className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-line bg-white px-2.5 text-xs font-semibold text-navy hover:border-blue disabled:opacity-40"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={globalIndex >= logos.length - 1 || reordering}
                      onClick={() => void handleMoveOrder(globalIndex, 1)}
                      aria-label={`Move ${item.name} down`}
                      className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-line bg-white px-2.5 text-xs font-semibold text-navy hover:border-blue disabled:opacity-40"
                    >
                      ↓
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className={ADMIN_PILL_BTN_SECONDARY}
                    >
                      <AdminIcon name="edit" />
                      <span>Edit</span>
                    </button>
                    <TwoStepDeleteButton
                      ariaLabel={`Delete ${item.name}`}
                      onConfirm={() => handleDelete(item)}
                    />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
