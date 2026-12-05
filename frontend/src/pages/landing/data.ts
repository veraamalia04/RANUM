import { Heart, Laptop, Lightbulb, MessageCircle, Music, Palette, Puzzle, Search, Sprout, Star, Trophy, Users } from 'lucide-react'
import type { SocialLink } from '../../components/Footer'
import { t } from '../../lib/i18n'

// All landing page content lives here (copy from landing-page-belum-login.jpeg); the sections only .map() over it.

// Cream card on the yellow page background, used by every middle section
export const paperCard = 'mx-auto w-full max-w-6xl rounded-[2.5rem] bg-background shadow-sm'

// The hash router owns "#/...", so section links scroll instead of using "#id" anchors
export const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export const navLinks = [
  { label: t('Beranda'), section: 'home' },
  { label: t('Jelajah'), section: 'explore' },
  { label: t('Cara Kerja'), section: 'how-it-works' },
  { label: t('Tentang'), section: 'about' },
]

// `className` tints the card, `iconClass` colors the big icon like the illustrations in the design
export const pillars = [
  { title: t('TEMUKAN'), text: t('Temukan hal-hal yang kamu sukai.'), icon: Palette, className: 'bg-sun/40', iconClass: 'fill-sun text-peach' },
  { title: t('JELAJAHI'), text: t('Coba berbagai aktivitas dan tantangan.'), icon: Puzzle, className: 'bg-sky/40', iconClass: 'fill-sky text-[#4a8fd6]' },
  { title: t('TUMBUH'), text: t('Kembangkan kemampuanmu sedikit demi sedikit.'), icon: Sprout, className: 'bg-mint', iconClass: 'fill-[#7cc46b] text-primary' },
]

export const curiosityCategories = [
  { title: t('Kreatif'), description: t('Lukis, desain, buat karya!'), icon: Palette, className: 'bg-blush/35', iconClass: 'fill-sun text-peach' },
  { title: t('Musik'), description: t('Dengar, belajar, berkarya!'), icon: Music, className: 'bg-sky/35', iconClass: 'fill-[#7fbef5] text-[#4a8fd6]' },
  { title: t('Teknologi'), description: t('Kode, bangun, inovasi!'), icon: Laptop, className: 'bg-mint', iconClass: 'fill-sky text-[#4a8fd6]' },
  { title: t('Komunikasi'), description: t('Berani berbicara, luas pertemanan!'), icon: MessageCircle, className: 'bg-[#ebe4fb]', iconClass: 'fill-[#c9b8f5] text-[#7d64d6]' },
  { title: t('Olahraga'), description: t('Jaga kesehatan, raih semangat!'), icon: Trophy, className: 'bg-peach/20', iconClass: 'fill-sun text-peach' },
]

// `className` is the blob behind the icon, `badge` the number bubble on top
export const journeySteps = [
  { number: '01', title: t('TEMUKAN'), text: t('Kenali minat dan potensimu.'), icon: Search, className: 'bg-sun/45', badge: 'bg-sun text-primary' },
  { number: '02', title: t('JELAJAHI'), text: t('Ikuti aktivitas dan tantangan.'), icon: Star, className: 'bg-sky/45', badge: 'bg-[#4a8fd6] text-white' },
  { number: '03', title: t('TUMBUH'), text: t('Bangun karya dan perkembanganmu.'), icon: Sprout, className: 'bg-mint', badge: 'bg-primary text-primary-foreground' },
]

// Example numbers for the "Show Your Growth" illustration, not real data.
// `bar` colors the bar inside shadcn's Progress (written out in full so Tailwind sees the classes)
export const growthSkills = [
  { label: t('Kreativitas'), value: 75, icon: Star, iconClass: 'fill-sun text-sun', bar: '[&_[data-slot=progress-indicator]]:bg-primary' },
  { label: t('Rasa Ingin Tahu'), value: 65, icon: Lightbulb, iconClass: 'text-peach', bar: '[&_[data-slot=progress-indicator]]:bg-sun' },
  { label: t('Kerja Sama'), value: 50, icon: Users, iconClass: 'text-[#4a8fd6]', bar: '[&_[data-slot=progress-indicator]]:bg-[#5aa9f0]' },
  { label: t('Percaya Diri'), value: 35, icon: Heart, iconClass: 'fill-blush text-[#e8667f]', bar: '[&_[data-slot=progress-indicator]]:bg-blush' },
]

// Fill in a URL to show that network's icon in the footer
export const socialLinks: SocialLink[] = [
  { label: 'Instagram', url: '' },
  { label: 'YouTube', url: '' },
  { label: 'TikTok', url: '' },
]
