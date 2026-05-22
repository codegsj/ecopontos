import { useState } from 'react'
import { useApp, getLevel } from '../contexts/AppContext'
import { useToast } from '../contexts/ToastContext'
import { CheckCircle, XCircle, Clock, Users, Camera, Zap, Shield, Mail } from 'lucide-react'

export default function Admin() {
  const { pendingSubmissions, submissions, users, redemptions, approveSubmission, rejectSubmission } = useApp()
  const { showToast } = useToast()
  const [pts, setPts] = useState({})
  const [tab, setTab] = useState('pending')

  function approve(sub) {
    const points = Number(pts[sub.id]) || 100
    approveSubmission(sub.id, points)
    setPts(p => { const n = { ...p }; delete n[sub.id]; return n })
    showToast(`${sub.userName} recebeu ${points} pontos!`, 'success')
  }

  function reject(sub) {
    rejectSubmission(sub.id)
    showToast(`Envio de ${sub.userName} reprovado.`, 'warning')
  }

  const list = tab === 'pending'
    ? pendingSubmissions
    : [...submissions].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  const moradores = [...users]
    .filter(u => u.role === 'morador')
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  const stats = [
    { label: 'Moradores', value: users.filter(u => u.role === 'morador').length, icon: Users, color: '#60a5fa' },
    { label: 'Total envios', value: submissions.length, icon: Camera, color: 'rgba(241,245,249,0.5)' },
    { label: 'Pendentes', value: pendingSubmissions.length, icon: Clock, color: '#fbbf24' },
    { label: 'Aprovados', value: submissions.filter(s => s.status === 'approved').length, icon: CheckCircle, color: '#4ade80' },
  ]

  return (
    <div style={{ background: 'var(--bg-0)', minHeight: 'calc(100vh - 64px)', padding: '40px 0' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(251,191,36,0.1)',
            border: '1px solid rgba(251,191,36,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Shield size={19} color="#fbbf24" />
          </div>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.02em', marginBottom: 2 }}>Painel Admin</h1>
            <p style={{ fontSize: 13, color: 'rgba(241,245,249,0.4)' }}>Gerencie os comprovantes enviados</p>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, marginBottom: 32 }}>
          {stats.map((s, i) => (
            <div key={i} className="stat-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'rgba(241,245,249,0.4)' }}>{s.label}</span>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: `${s.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <s.icon size={14} color={s.color} />
                </div>
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#f1f5f9', lineHeight: 1 }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 20, background: 'rgba(255,255,255,0.03)',
          border: '1px solid var(--border)', borderRadius: 10, padding: 4, width: 'fit-content' }}>
          {[
            { id: 'pending', label: `Pendentes (${pendingSubmissions.length})` },
            { id: 'all', label: `Todos (${submissions.length})` },
            { id: 'users', label: `Usuários (${moradores.length})` },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ padding: '8px 16px', borderRadius: 7, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 500, transition: 'all 0.2s',
                background: tab === t.id ? 'rgba(255,255,255,0.08)' : 'transparent',
                color: tab === t.id ? '#f1f5f9' : 'rgba(241,245,249,0.45)' }}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'users' && (
          <div className="card-flat" style={{ overflow: 'hidden' }}>
            {moradores.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '56px 24px' }}>
                <Users size={36} color="rgba(241,245,249,0.15)" style={{ margin: '0 auto 14px', display: 'block' }} />
                <p style={{ fontSize: 14, color: 'rgba(241,245,249,0.4)' }}>Nenhum morador cadastrado ainda</p>
              </div>
            ) : moradores.map((u, i) => {
              const level = getLevel(u.points)
              const userSubs = submissions.filter(s => s.userId === u.id)
              const userApproved = userSubs.filter(s => s.status === 'approved').length
              const userRedemptions = redemptions.filter(r => r.userId === u.id).length
              return (
                <div key={u.id} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px',
                  borderBottom: i < moradores.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  {/* Avatar */}
                  <div style={{ width: 42, height: 42, borderRadius: '50%', flexShrink: 0,
                    background: 'linear-gradient(135deg, #22c55e, #0891b2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 17, fontWeight: 800, color: '#fff' }}>
                    {u.name.charAt(0).toUpperCase()}
                  </div>
                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#f1f5f9', marginBottom: 3 }}>{u.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'rgba(241,245,249,0.35)' }}>
                      <Mail size={11} />
                      <span>{u.email}</span>
                    </div>
                  </div>
                  {/* Stats */}
                  <div style={{ display: 'flex', gap: 20, flexShrink: 0 }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: '#4ade80' }}>{u.points}</div>
                      <div style={{ fontSize: 10, color: 'rgba(241,245,249,0.3)', marginTop: 1 }}>pontos</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: '#60a5fa' }}>{userApproved}</div>
                      <div style={{ fontSize: 10, color: 'rgba(241,245,249,0.3)', marginTop: 1 }}>aprovados</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: '#a78bfa' }}>{userRedemptions}</div>
                      <div style={{ fontSize: 10, color: 'rgba(241,245,249,0.3)', marginTop: 1 }}>resgates</div>
                    </div>
                  </div>
                  {/* Level badge */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 10px', borderRadius: 8,
                    background: `${level.color}12`, border: `1px solid ${level.color}25`, flexShrink: 0 }}>
                    <span style={{ fontSize: 14 }}>{level.emoji}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: level.color }}>{level.name}</span>
                  </div>
                  {/* Member since */}
                  <div style={{ fontSize: 11, color: 'rgba(241,245,249,0.25)', flexShrink: 0, textAlign: 'right' }}>
                    desde<br />{new Date(u.createdAt).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' })}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {tab !== 'users' && list.length === 0 && (
          <div className="card-flat" style={{ textAlign: 'center', padding: '56px 24px' }}>
            <CheckCircle size={36} color="rgba(74,222,128,0.3)" style={{ margin: '0 auto 14px', display: 'block' }} />
            <p style={{ fontSize: 14, color: 'rgba(241,245,249,0.4)' }}>Nenhum envio pendente — tudo em dia!</p>
          </div>
        )}
        {tab !== 'users' && list.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {list.map(sub => (
              <div key={sub.id} className="card-flat" style={{ overflow: 'hidden' }}>
                <div style={{ display: 'flex', gap: 16, padding: '18px 20px' }}>
                  {sub.photoData ? (
                    <img src={sub.photoData} alt="" style={{ width: 80, height: 80, borderRadius: 10, objectFit: 'cover', border: '1px solid var(--border)', flexShrink: 0 }} />
                  ) : (
                    <div style={{ width: 80, height: 80, borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Camera size={24} color="rgba(241,245,249,0.15)" />
                    </div>
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                      <div>
                        <span style={{ fontSize: 15, fontWeight: 600, color: '#f1f5f9' }}>{sub.userName}</span>
                        <span style={{ fontSize: 12, color: 'rgba(241,245,249,0.35)', marginLeft: 8 }}>
                          {new Date(sub.createdAt).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <span className={`badge ${sub.status === 'pending' ? 'badge-yellow' : sub.status === 'approved' ? 'badge-green' : 'badge-red'}`}>
                        {sub.status === 'pending' ? 'Pendente' : sub.status === 'approved' ? 'Aprovado' : 'Reprovado'}
                      </span>
                    </div>
                    <p style={{ fontSize: 13, color: 'rgba(241,245,249,0.55)', marginBottom: 6 }}>{sub.description || '—'}</p>
                    <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'rgba(241,245,249,0.35)', flexWrap: 'wrap' }}>
                      {sub.category && <span>📦 {sub.category}</span>}
                      {sub.location && <span>📍 {sub.location}</span>}
                      {sub.status === 'approved' && <span style={{ color: '#4ade80', fontWeight: 600 }}>+{sub.points} pts</span>}
                    </div>
                  </div>
                </div>
                {sub.status === 'pending' && (
                  <div style={{ borderTop: '1px solid var(--border)', padding: '12px 20px', background: 'rgba(255,255,255,0.015)',
                    display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
                      <Zap size={15} color="#4ade80" />
                      <input className="input" type="number" min="10" max="500" placeholder="100"
                        value={pts[sub.id] || ''} onChange={e => setPts(p => ({ ...p, [sub.id]: e.target.value }))}
                        style={{ width: 88, padding: '8px 12px', fontSize: 13 }} />
                      <span style={{ fontSize: 13, color: 'rgba(241,245,249,0.4)' }}>pontos</span>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn-primary" style={{ padding: '8px 16px', fontSize: 13 }} onClick={() => approve(sub)}>
                        <CheckCircle size={14} /> Aprovar
                      </button>
                      <button className="btn-danger" style={{ fontSize: 13 }} onClick={() => reject(sub)}>
                        <XCircle size={14} /> Reprovar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
