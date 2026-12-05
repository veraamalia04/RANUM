import { LoaderCircle } from 'lucide-react'
import { t } from '../lib/i18n'

export default function Loader({ fullScreen = false }: { fullScreen?: boolean }) {
  return (
    <div className={fullScreen ? 'grid min-h-svh place-items-center' : 'grid place-items-center py-10'}>
      <LoaderCircle className="animate-spin text-muted-foreground" size={fullScreen ? 32 : 24} aria-label={t('Memuat')} />
    </div>
  )
}
