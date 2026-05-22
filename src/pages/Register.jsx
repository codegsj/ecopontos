import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import { Leaf, Mail, Lock, User, ArrowRight, Building2 } from 'lucide-react'

const ROLES = [
  { value: 'morador', label: 'Morador', desc: 'Quero ganhar pontos descartando corretamente', icon: User },
  { value: 'comerciante', label: 'Comerciante', desc: 'Sou um estabelecimento parceiro', icon: Building2 },
]

export default function Register() {
  const { register } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', role: 'morador' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) return setError('As senhas não coincidem.')
    if (form.password.length < 6) return setError('A senha deve ter pelo menos 6 caracteres.')
    setLoading(true)
    await new Promise(r => setTimeout(r, 500))
    const res = register({ name: form.name, email: form.email, password: form.password, role: form.role })
    setLoading(false)
    if (res.error) return setError(res.error)
    navigate('/dashboard')
  }

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '40px 20px', background: 'var(--bg-0)', position: 'relative', overflow: 'hidden' }}>

      <div className="glow-orb" style={{ width: 500, height: 500, background: 'rgba(34,197,94,0.06)', top: -200, left: '50%', transform: 'translateX(-50%)' }} />

      <div className="animate-fade-up" style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(74,222,128,0.1)',
            border: '1px solid rgba(74,222,128,0.2)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', margin: '0 auto 20px' }}>
            <Leaf size={24} color="#4ade80" />
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.02em', marginBottom: 8 }}>
            Criar sua conta
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(241,245,249,0.45)' }}>Comece a ganhar pontos pelo bairro</p>
        </div>

        <div className="card-flat" style={{ padding: 28 }}>
          {error && (
            <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
              borderRadius: 8, padding: '11px 14px', marginBottom: 20, fontSize: 13, color: '#f87171' }}>
              {error}
            </div>
          )}

          {/* Role selector */}
          <div style={{ marginBottom: 22 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'rgba(241,245,249,0.7)', marginBottom: 10 }}>
              Tipo de conta
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {ROLES.map(r => (
                <button key={r.value} type="button" onClick={() => setForm(f => ({ ...f, role: r.value }))}
                  style={{ padding: '14px 12px', borderRadius: 10, textAlign: 'left', cursor: 'pointer',
                    background: form.role === r.value ? 'rgba(74,222,128,0.08)' : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${form.role === r.value ? 'rgba(74,222,128,0.35)' : 'rgba(255,255,255,0.07)'}`,
                    transition: 'all 0.2s' }}>
                  <r.icon size={16} color={form.role === r.value ? '#4ade80' : 'rgba(241,245,249,0.4)'} style={{ marginBottom: 6 }} />
                  <div style={{ fontSize: 13, fontWeight: 600, color: form.role === r.value ? '#f1f5f9' : 'rgba(241,245,249,0.6)' }}>
                    {r.label}
                  </div>
                  <div style={{ fontSize: 11, color: 'rgba(241,245,249,0.35)', marginTop: 3, lineHeight: 1.4 }}>{r.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'rgba(241,245,249,0.7)', marginBottom: 8 }}>Nome completo</label>
              <div className="input-icon">
                <User size={16} className="icon" />
                <input className="input" type="text" required placeholder="Seu nome completo"
                  value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'rgba(241,245,249,0.7)', marginBottom: 8 }}>E-mail</label>
              <div className="input-icon">
                <Mail size={16} className="icon" />
                <input className="input" type="email" required placeholder="seu@email.com"
                  value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'rgba(241,245,249,0.7)', marginBottom: 8 }}>Senha</label>
                <div className="input-icon">
                  <Lock size={16} className="icon" />
                  <input className="input" type="password" required placeholder="Mínimo 6 car."
                    value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'rgba(241,245,249,0.7)', marginBottom: 8 }}>Confirmar</label>
                <div className="input-icon">
                  <Lock size={16} className="icon" />
                  <input className="input" type="password" required placeholder="Repita a senha"
                    value={form.confirm} onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))} />
                </div>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary"
              style={{ fontSize: 14, padding: '12px', marginTop: 6, width: '100%', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Criando conta...' : <> Criar conta grátis <ArrowRight size={15} /> </>}
            </button>
          </form>
        </div>

        <p style={{ textAlign: 'center', fontSize: 13, color: 'rgba(241,245,249,0.4)', marginTop: 20 }}>
          Já tem conta?{' '}
          <Link to="/login" style={{ color: '#4ade80', fontWeight: 500, textDecoration: 'none' }}>
            Entrar
          </Link>
        </p>
      </div>
    </div>
  )
}
