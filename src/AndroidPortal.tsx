import { useState, type FormEvent } from 'react'
import { Download, LogOut } from 'lucide-react'

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/$/, '') ?? ''
const SUPABASE_ANON = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? ''
const WORKER_URL = (import.meta.env.VITE_APK_WORKER_URL as string | undefined)?.replace(/\/$/, '') ?? ''

interface SessionState {
  accessToken: string
  email: string
  plan?: string
  hasCelularPack?: boolean
  sha256?: string
  version?: string
}

export function AndroidPortal() {
  const configured = Boolean(SUPABASE_URL && SUPABASE_ANON && WORKER_URL)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [session, setSession] = useState<SessionState | null>(null)

  async function handleLogin(e: FormEvent) {
    e.preventDefault()
    setError('')
    setInfo('')
    const cleanEmail = email.trim()
    if (!cleanEmail || !password) {
      setError('Ingresa tu correo y contraseña.')
      return
    }
    setBusy(true)
    try {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_ANON,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: cleanEmail, password })
      })
      const data = (await res.json()) as {
        access_token?: string
        user?: { email?: string }
        error_description?: string
        msg?: string
      }
      if (!res.ok || !data.access_token) {
        setError(data.error_description || data.msg || 'Correo o contraseña incorrectos.')
        return
      }

      const check = await fetch(`${WORKER_URL}/api/android/download`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${data.access_token}`,
          'Content-Type': 'application/json'
        }
      })
      const checkJson = (await check.json()) as {
        allowed?: boolean
        plan?: string
        has_celular_pack?: boolean
        sha256?: string
        version?: string
        error?: string
      }
      if (!check.ok || !checkJson.allowed) {
        setError(checkJson.error || 'Tu cuenta no tiene un plan de pago activo.')
        return
      }

      setSession({
        accessToken: data.access_token,
        email: data.user?.email || cleanEmail,
        plan: checkJson.plan,
        hasCelularPack: Boolean(checkJson.has_celular_pack),
        sha256: checkJson.sha256,
        version: checkJson.version
      })
      setPassword('')
      setInfo('Acceso verificado. Ya puedes descargar TikPrimeCel.')
    } catch {
      setError('No se pudo conectar con el servicio de autenticación.')
    } finally {
      setBusy(false)
    }
  }

  async function handleDownload() {
    if (!session) return
    setBusy(true)
    setError('')
    try {
      const res = await fetch(`${WORKER_URL}/api/android/download`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${session.accessToken}` }
      })
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string }
        setError(err.error || 'No se pudo descargar el archivo.')
        return
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'TikPrimeCel.apk'
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      setInfo('Descarga iniciada. Ábrela en tu Android para instalarla.')
    } catch {
      setError('No se pudo descargar. Revisa tu internet e intenta otra vez.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="portal">
      {!configured ? (
        <div className="stack">
          <h3>Instálala desde tu PC</h3>
          <p>Abre TikPrime, entra a Celular Studio y escanea el código con tu Android. La descarga sale de tu propia PC.</p>
        </div>
      ) : session ? (
        <div className="stack">
          <h3>Todo listo</h3>
          <p>{session.email} · Plan {session.plan}</p>
          <button type="button" className="btn solid" disabled={busy} onClick={() => void handleDownload()}>
            <Download size={18} /> {busy ? 'Preparando…' : `Descargar TikPrimeCel ${session.version || ''}`}
          </button>
          <button type="button" className="btn quiet" onClick={() => setSession(null)}>
            <LogOut size={16} /> Usar otra cuenta
          </button>
          {session.sha256 && (
            <details className="hash">
              <summary>Código para comprobar el archivo</summary>
              <code>{session.sha256}</code>
            </details>
          )}
          {info && <p className="ok" role="status">{info}</p>}
          {error && <p className="bad" role="alert">{error}</p>}
        </div>
      ) : (
        <form className="stack" onSubmit={(e) => void handleLogin(e)}>
          <h3>Descarga TikPrimeCel</h3>
          <p>Entra con tu cuenta de TikPrime. Viene con PLUS y PRO.</p>
          <label>
            Correo
            <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            Contraseña
            <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          {error && <p className="bad" role="alert">{error}</p>}
          <button type="submit" className="btn solid" disabled={busy}>
            {busy ? 'Revisando tu plan…' : 'Entrar para descargar'}
          </button>
          <p className="hint">También puedes instalarla desde la PC: TikPrime → Celular Studio → escanea el código.</p>
        </form>
      )}
    </div>
  )
}
