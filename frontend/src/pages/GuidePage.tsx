import { Info } from 'lucide-react'
import { SectionTitle } from '../components/Decorations'
import type { User } from '../lib/api'
import { ALL_CATEGORIES, CATEGORIES } from '../lib/categories'
import { t } from '../lib/i18n'
import { cn } from '../lib/utils'
import { categoryExamples, photoUrl, sections, type Part, type Photo } from './guide/content'

// "Panduan" (#/panduan): how to use RANUM, for every role. The reader's own role section is marked "Untukmu".
export default function GuidePage({ me }: { me: User }) {
  const mine = me.role === 'Siswa' ? 'Siswa' : 'Guru'

  return (
    <div className="mx-auto grid max-w-3xl gap-6">
      <div className="grid gap-1">
        <SectionTitle as="h1">{t('Panduan Penggunaan')}</SectionTitle>
        <p className="text-muted-foreground">{t('Semua yang perlu kamu tahu untuk memakai RANUM, untuk Guru dan Siswa.')}</p>
      </div>

      {/* The hash router owns "#/...", so the contents scroll instead of using "#id" anchors */}
      <nav aria-label={t('Daftar isi')} className="rounded-3xl bg-card p-5 shadow-sm">
        <h2 className="mb-2 font-heading text-lg font-bold">{t('Daftar isi')}</h2>
        <ol className="grid gap-1 sm:grid-cols-2">
          {sections.map((s, i) => (
            <li key={s.id}>
              <button type="button" onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })}
                className="flex w-full items-center gap-2 rounded-full px-3 py-1.5 text-left font-semibold hover:bg-sun/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                <span className={cn('grid size-7 shrink-0 place-items-center rounded-full text-sm', s.tint)}>{i + 1}</span>
                {s.title}
                {s.audience === mine && <MineChip />}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      {sections.map((s, i) => (
        <section key={s.id} id={s.id} className="grid scroll-mt-24 gap-4 rounded-3xl bg-card p-5 shadow-sm sm:p-7">
          <header className="flex items-center gap-3">
            <span className={cn('grid size-11 shrink-0 place-items-center rounded-2xl', s.tint)}><s.icon size={22} aria-hidden /></span>
            <h2 className="font-heading text-2xl font-bold">{i + 1}. {s.title}</h2>
            {s.audience === mine && <MineChip />}
          </header>
          {s.intro && <p>{s.intro}</p>}
          {s.id === 'kategori' && <CategoryTable />}
          {s.parts.map((p) => <GuidePart key={p.title} part={p} />)}
        </section>
      ))}
    </div>
  )
}

function MineChip() {
  return <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">{t('Untukmu')}</span>
}

function GuidePart({ part }: { part: Part }) {
  return (
    <div className="grid gap-2 border-t border-primary/10 pt-4 first-of-type:border-0 first-of-type:pt-0">
      <h3 className="font-heading text-lg font-bold">{part.title}</h3>
      {part.text && <p>{part.text}</p>}
      {part.steps && (
        <ol className="grid gap-1.5">
          {part.steps.map((step, i) => (
            <li key={step} className="flex gap-2.5">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sun text-xs font-bold" aria-hidden>{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      )}
      {part.points && <ul className="grid list-disc gap-1 pl-5 marker:text-primary">{part.points.map((p) => <li key={p}>{p}</li>)}</ul>}
      {part.note && (
        <p className="flex gap-2 rounded-2xl bg-sky/25 p-3 text-sm">
          <Info size={18} className="mt-0.5 shrink-0" aria-hidden /> {part.note}
        </p>
      )}
      {part.photo && <Screenshot photo={part.photo} />}
    </div>
  )
}

// Full-page screenshots are tall: capped here, the link opens the whole image.
// A GIF can't be paused, so readers who prefer reduced motion get the still JPG instead.
function Screenshot({ photo }: { photo: Photo }) {
  const full = photoUrl(photo.name, photo.gif ? 'gif' : 'jpg')
  return (
    <figure className="grid gap-1">
      <a href={full} target="_blank" rel="noreferrer"
        className="block overflow-hidden rounded-2xl border border-primary/15 shadow-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
        <picture>
          {photo.gif && <source media="(prefers-reduced-motion: no-preference)" srcSet={full} />}
          <img src={photoUrl(photo.name)} alt={photo.alt} loading="lazy" className="max-h-[28rem] w-full object-cover object-top" />
        </picture>
      </a>
      <figcaption className="text-xs text-muted-foreground">
        {photo.alt} · {photo.gif && <>{t('animasi langkah demi langkah')} · </>}{t('klik untuk memperbesar')}
      </figcaption>
    </figure>
  )
}

function CategoryTable() {
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {ALL_CATEGORIES.map((c) => {
        const { label, icon: Icon, bg, color } = CATEGORIES[c]
        return (
          <li key={c} className={cn('flex gap-3 rounded-2xl p-3', bg)}>
            <Icon size={28} className={cn('shrink-0', color)} aria-hidden />
            <div>
              <p className="font-bold">{label}</p>
              <p className="text-sm">{categoryExamples[c]}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
