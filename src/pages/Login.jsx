import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import { useToast } from '../contexts/ToastContext'
import { Leaf, Mail, Lock, ArrowRight } from 'lucide-react'

export default function Login() {
  const { login } = useApp()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 500))
    const res = login(form.email, form.password)
    setLoading(false)
    if (res.error) return setError(res.error)
    showToast(`Bem-vindo de volta!`, 'success')
    navigate('/dashboard')
  }

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '40px 20px', background: 'var(--bg-0)', position: 'relative', overflow: 'hidden' }}>
      <div className="glow-orb" style={{ width: 500, height: 500, background: 'rgba(34,197,94,0.06)', top: -200, left: '50%', transform: 'translateX(-50%)' }} />
      <div className="animate-fade-up" style={{ width: '100%', maxWidth: 420, position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(74,222,128,0.1)',
            border: '1px solid rgba(74,222,128,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <Leaf size={24} color="#4ade80" />
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.02em', marginBottom: 8 }}>Bem-vindo de volta</h1>
          <p style={{ fontSize: 14, color: 'rgba(241,245,249,0.45)' }}>Entre na sua conta EcoPontos</p>
        </div>

        <div style={{ background: 'rgba(96,165,250,0.07)', border: '1px solid rgba(96,165,250,0.15)', borderRadius: 10, padding: '12px 16px', marginBottom: 24 }}>
          <p style={{ fontSize: 12, color: 'rgba(96,165,250,0.8)', margin: 0 }}>
            <strong style={{ color: '#60a5fa' }}>Admin:</strong> admin@ecopontos.com · admin123
          </p>
        </div>

        <div className="card-flat" style={{ padding: 28 }}>
          {error && (
            <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
              borderRadius: 8, padding: '11px 14px', marginBottom: 20, fontSize: 13, color: '#f87171' }}>{error}</div>
          )}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'rgba(241,245,249,0.7)', marginBottom: 8 }}>E-mail</label>
              <div className="input-icon">
                <Mail size={16} className="icon" />
                <input className="input" type="email" required placeholder="seu@email.com"
                  value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'rgba(241,245,249,0.7)', marginBottom: 8 }}>Senha</label>
              <div className="input-icon">
                <Lock size={16} className="icon" />
                <input className="input" type="password" required placeholder="••••••••"
                  value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary"
              style={{ fontSize: 14, padding: '12px', marginTop: 4, width: '100%', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Entrando...' : <> Entrar <ArrowRight size={15} /> </>}
            </button>
          </form>
        </div>

        <p style={{ textAlign: 'center', fontSize: 13, color: 'rgba(241,245,249,0.4)', marginTop: 20 }}>
          Não tem conta?{' '}
          <Link to="/cadastro" style={{ color: '#4ade80', fontWeight: 500, textDecoration: 'none' }}>Cadastre-se grátis</Link>
        </p>
      </div>
    </div>
  )
}
