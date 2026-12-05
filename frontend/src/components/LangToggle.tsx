import { Languages } from 'lucide-react'
import { lang, setLang } from '../lib/i18n'
import { cn } from '../lib/utils'

// ID / EN switch for the UI; the active language is the bold one
export default function LangToggle({ className }: { className?: string }) {
  const next = lang === 'id' ? 'en' : 'id'
  return (
    <button type="button" onClick={() => setLang(next)} aria-label={next === 'en' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
      className={cn('inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-sm font-bold text-primary transition-colors hover:bg-sun/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none', className)}>
      <Languages size={16} aria-hidden />
      <span className={lang === 'id' ? '' : 'opacity-50'}>ID</span>
      <span aria-hidden className="opacity-40">/</span>
      <span className={lang === 'en' ? '' : 'opacity-50'}>EN</span>
    </button>
  )
}
