import { useState, type FormEvent } from 'react'
import { GraduationCap, KeyRound, Pencil, Save, Trash2, User as UserIcon } from 'lucide-react'
import ErrorText from '../../components/ErrorText'
import Field from '../../components/Field'
import SubmitButton from '../../components/SubmitButton'
import { Button } from '../../components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../components/ui/dialog'
import { Input } from '../../components/ui/input'
import { NativeSelect, NativeSelectOption } from '../../components/ui/native-select'
import { api, KELAS, type User } from '../../lib/api'
import { useAction } from '../../lib/hooks'
import { t } from '../../lib/i18n'

// Edit and delete buttons for one account in Kelola Akun; onChange reloads the list
export default function UserActions({ user, onChange }: { user: User; onChange: () => void }) {
  const [open, setOpen] = useState(false)

  async function remove() {
    const warning = user.role === 'Guru'
      ? t('Hapus akun {name}? Semua tantangan buatannya dan jawaban siswa di dalamnya ikut terhapus.', { name: user.username })
      : t('Hapus akun {name}? Karya, portofolio, dan jawabannya ikut terhapus.', { name: user.username })
    if (!confirm(warning)) return
    await api(`/users/${user.id}`, 'DELETE').then(onChange, (e: Error) => alert(e.message))
  }

  return (
    <div className="ml-auto flex shrink-0 gap-1">
      <Button variant="ghost" size="icon-sm" onClick={() => setOpen(true)}
        aria-label={t('Edit {name}', { name: user.username })} title={t('Edit akun')}>
        <Pencil />
      </Button>
      <Button variant="ghost" size="icon-sm" className="hover:text-destructive" onClick={remove}
        aria-label={t('Hapus {title}', { title: user.username })} title={t('Hapus akun')}>
        <Trash2 />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogTitle className="text-xl font-bold">{t('Edit akun')}</DialogTitle>
          <DialogDescription>{t('Kosongkan password kalau tidak ingin menggantinya.')}</DialogDescription>
          <EditForm user={user} onSaved={() => { setOpen(false); onChange() }} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function EditForm({ user, onSaved }: { user: User; onSaved: () => void }) {
  const { status, error, run } = useAction()

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const saved = await run(() => api<User>(`/users/${user.id}`, 'PUT', {
      username: form.get('username'),
      // Empty = keep the current password
      password: form.get('password') || null,
      kelas: user.role === 'Siswa' ? Number(form.get('kelas')) : null,
    }))
    if (saved) onSaved()
  }

  return (
    <form className="grid gap-4" onSubmit={submit}>
      <Field label="Username" inputIcon={UserIcon}>
        <Input name="username" defaultValue={user.username} required minLength={3} maxLength={30} />
      </Field>
      {user.role === 'Siswa' && (
        <Field label={t('Kelas')} inputIcon={GraduationCap}>
          <NativeSelect name="kelas" required defaultValue={user.kelas ?? ''} className="w-full">
            {KELAS.map((k) => <NativeSelectOption key={k} value={k}>{t('Kelas {k}', { k })}</NativeSelectOption>)}
          </NativeSelect>
        </Field>
      )}
      <Field label={t('Password baru (opsional)')} inputIcon={KeyRound}>
        <Input name="password" type="password" minLength={6} autoComplete="new-password" />
      </Field>
      <ErrorText error={error} />
      <SubmitButton status={status} icon={Save} big>{t('Simpan perubahan')}</SubmitButton>
    </form>
  )
}
