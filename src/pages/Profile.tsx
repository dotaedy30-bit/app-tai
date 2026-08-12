import { Cake, Check, Mail, Pencil, Phone, Save, UserRound, X, Camera } from 'lucide-react'
import { useEffect, useState, useRef } from 'react'
import { Button } from '../components/Button'
import { initialsOf } from '../utils/format'
import { useProfile } from '../hooks/useProfile'
import { useToast } from '../hooks/useToast'
import type { Profile } from '../services/api'

const FIELDS: { key: keyof Profile; label: string; icon: typeof UserRound; placeholder: string; type?: string }[] = [
  { key: 'name', label: 'Nome', icon: UserRound, placeholder: 'Seu nome' },
  { key: 'phone', label: 'Telefone', icon: Phone, placeholder: '(95) 90000-0000', type: 'tel' },
  { key: 'whatsapp', label: 'WhatsApp', icon: Phone, placeholder: '(95) 90000-0000', type: 'tel' },
  { key: 'birthDate', label: 'Data de nascimento', icon: Cake, placeholder: 'dd/mm/aaaa', type: 'date' },
  { key: 'email', label: 'E-mail', icon: Mail, placeholder: 'voce@email.com', type: 'email' },
]

export function ProfilePage() {
  const { profile, save, saving } = useProfile()
  const { toast } = useToast()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState<Profile>(profile)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setDraft(profile)
  }, [profile])

  const update = (key: keyof Profile, value: string) => setDraft((d) => ({ ...d, [key]: value }))

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let { width, height } = img
        if (width > 512 || height > 512) {
          if (width > height) {
            height = (height / width) * 512
            width = 512
          } else {
            width = (width / height) * 512
            height = 512
          }
        }
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx?.drawImage(img, 0, 0, width, height)
        update('avatar', canvas.toDataURL('image/jpeg', 0.85))
      }
      img.src = ev.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  const doSave = async () => {
    if (draft.name.trim().length < 2) {
      toast('Informe seu nome', 'error')
      return
    }
    await save(draft)
    setEditing(false)
    toast('Perfil atualizado com sucesso')
  }

  const Avatar = (
    <div className="profile-head">
      <div 
        className="avatar" 
        style={{ position: 'relative', overflow: 'hidden', cursor: editing ? 'pointer' : 'default' }} 
        onClick={() => editing && fileInputRef.current?.click()}
      >
        <span className="avatar__ring" />
        {draft.avatar ? (
          <img src={draft.avatar} alt="Avatar" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
        ) : (
          <span style={{ position: 'relative', zIndex: 1 }}>{initialsOf(draft.name || 'Cliente')}</span>
        )}
        {editing && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', zIndex: 2 }}>
            <Camera size={26} />
          </div>
        )}
      </div>
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: 18, fontWeight: 600 }}>{draft.name || 'Cliente'}</p>
        <p className="text-tiny text-muted">Seu Perfil</p>
      </div>
      {editing && <input type="file" accept="image/*" ref={fileInputRef} style={{ display: 'none' }} onChange={handleImageChange} />}
    </div>
  )

  return (
    <div>
      {Avatar}

      {!editing ? (
        <>
          <Button variant="soft" block onClick={() => setEditing(true)}>
            <Pencil size={16} />
            Editar perfil
          </Button>
          <div style={{ marginTop: 18 }}>
            {FIELDS.map((field) => (
              <div key={field.key} className="profile-row">
                <span className="profile-row__icon">
                  <field.icon size={17} />
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p className="text-tiny" style={{ color: 'var(--ink-400)', fontWeight: 600 }}>
                    {field.label}
                  </p>
                  <p style={{ fontSize: 14, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {profile[field.key] || '—'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {FIELDS.map((field) => (
              <div key={field.key} className="field">
                <label className="field__label" htmlFor={`field-${field.key}`}>
                  {field.label}
                </label>
                <input
                  id={`field-${field.key}`}
                  className="field__input"
                  type={field.type ?? 'text'}
                  placeholder={field.placeholder}
                  value={draft[field.key] || ''}
                  onChange={(e) => update(field.key, e.target.value)}
                />
              </div>
            ))}
          </div>
          <div className="row" style={{ gap: 10, marginTop: 20 }}>
            <Button variant="soft" block onClick={() => { setDraft(profile); setEditing(false) }} disabled={saving}>
              <X size={16} />
              Cancelar
            </Button>
            <Button block onClick={doSave} disabled={saving}>
              <Save size={16} />
              {saving ? 'Salvando...' : 'Salvar'}
            </Button>
          </div>
        </>
      )}

      <div className="gradient-card card mt-5" style={{ padding: 18, display: 'inline-flex', flexDirection: 'column', gap: 6 }}>
        <p className="text-tiny" style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Check size={13} style={{ color: 'var(--purple-500)' }} />
          Seus dados ficam salvos neste dispositivo
        </p>
        <p className="text-tiny text-muted">
          Sua foto e informações são armazenadas localmente com segurança.
        </p>
      </div>
    </div>
  )
}