import { Angry, Frown, Laugh, Lightbulb, Meh, Moon, Smile, Zap, type LucideIcon } from 'lucide-react'
import { t } from './i18n'

// Ids must match backend/Models/Moods.cs
export const MOODS: { id: string; label: string; icon: LucideIcon; color: string }[] = [
  { id: 'senang', label: t('Senang'), icon: Smile, color: '#ffb800' },
  { id: 'gembira', label: t('Gembira'), icon: Laugh, color: '#ff8a00' },
  { id: 'semangat', label: t('Semangat'), icon: Zap, color: '#ff5e3a' },
  { id: 'penasaran', label: t('Penasaran'), icon: Lightbulb, color: '#2dbe60' },
  { id: 'ngantuk', label: t('Ngantuk'), icon: Moon, color: '#7c6cf2' },
  { id: 'biasa', label: t('Biasa'), icon: Meh, color: '#3fa7d6' },
  { id: 'sedih', label: t('Sedih'), icon: Frown, color: '#5b8def' },
  { id: 'marah', label: t('Marah'), icon: Angry, color: '#e5484d' },
]

export const findMood = (id: string | null) => MOODS.find((m) => m.id === id)
