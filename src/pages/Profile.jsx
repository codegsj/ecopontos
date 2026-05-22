import { useState } from 'react'
import { useApp, getLevel, getLevelProgress, LEVELS } from '../contexts/AppContext'
import { useToast } from '../contexts/ToastContext'
import { User, Mail, Edit2, CheckCircle, XCircle, Clock, Gift, Camera, Zap, Save } from 'lucide-react'

const STATUS = {
  pending:  { label: 'Pendente',  cls: 'badge-yellow', icon: Clock },
  approved: { label: 'Aprovado',  cls: 'badge-green',  icon: CheckCircle },
  rejected: { label: 'Reprovado', cls: 'badge-red',    icon: XCircle },
}

export default function Profile() {
  const { currentUser, getUserPoints, userSubmissions, userRedemptions, updateProfile } = useApp()
  const { showToast } = useToast()
  const points   = getUserPoints()
  const level    = getLevel(points)
  const progress = getLevelProgress(points)
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(currentUser.name)
  const [saving, setSaving] = useState(false)

  const totalEarned = userSubmissions.filter(s => s.status === 'approved').reduce((a, s) => a + s.points, 0)
  const approved = userSubmissions.filter(s => s.status === 'approved').length

  async function handleSave() {
    if (!name.trim()) return
    setSaving(true)
    await new Promise(r => setTimeout(r, 400))
    updateProfile({ name: name.trim() })
    setSaving(false)
    setEditing(false)
    showToast('Perfil atualizado com sucesso!', 'success')
  }

  const activity = [
    ...userSubmissions.map(s => ({ ...s, type: 'submission', date: new Date(s.createdAt) })),
    ...userRedemptions.map(r => ({ ...r, type: 'redemption', date: new Date(r.createdAt) })),
  ].sort((a, b) => b.date - a.date).slice(0, 10)

  return (
    <div style={{ background: 'var(--bg-0)', minHeight: 'calc(100vh - 64px)', padding: '40px 0' }}>
      <div className="container" style={{ maxWidth: 760 }}>
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.02em', marginBottom: 4 }}>Meu perfil</h1>
          <p style={{ fontSize: 14, color: 'rgba(241,245,249,0.4)' }}>Suas informações e histórico de atividades</p>
        </div>

        {/* Profile card */}
        <div className="card-flat" style={{ padding: 28, marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, flexWrap: 'wrap' }}>
            {/* Avatar */}
            <div style={{ width: 72, height: 72, borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg, #22c55e, #0891b2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 28, fontWeight: 800, color: '#fff',
              boxShadow: '0 0 24px rgba(34,197,94,0.3)' }}>
              {currentUser.name.charAt(0).toUpperCase()}
            </div>

            <div style={{ flex: 1, minWidth: 200 }}>
              {editing ? (
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
                  <input className="input" value={name} onChange={e => setName(e.target.value)}
                    style={{ fontSize: 18, fontWeight: 700, padding: '8px 12px', maxWidth: 260 }}
                    onKeyDown={e => e.key === 'Enter' && handleSave()} autoFocus />
                  <button className="btn-primary" style={{ padding: '8px 14px', fontSize: 13 }} onClick={handleSave} disabled={saving}>
                    <Save size={14} /> {saving ? '...' : 'Salvar'}
                  </button>
                  <button className="btn-ghost" onClick={() => { setEditing(false); setName(currentUser.name) }}>
                    Cancelar
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9', margin: 0 }}>{currentUser.name}</h2>
                  <button onClick={() => setEditing(true)} className="btn-ghost" style={{ padding: '4px 8px' }}>
                    <Edit2 size={14} />
                  </button>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                <Mail size={13} color="rgba(241,245,249,0.35)" />
                <span style={{ fontSize: 13, color: 'rgba(241,245,249,0.4)' }}>{currentUser.email}</span>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <span className={`badge ${currentUser.role === 'admin' ? 'badge-yellow' : 'badge-green'}`}>
                  {currentUser.role === 'admin' ? '⚡ Admin' : '🌿 Morador'}
                </span>
                <span className="badge badge-gray">
                  Membro desde {new Date(currentUser.createdAt).toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>

            {/* Points */}
            <div style={{ textAlign: 'right' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'flex-end', marginBottom: 4 }}>
                <Zap size={16} color="#4ade80" />
                <span style={{ fontSize: 28, fontWeight: 800, color: '#4ade80', lineHeight: 1 }}>{points.toLocaleString()}</span>
              </div>
              <div style={{ fontSize: 12, color: 'rgba(241,245,249,0.35)' }}>pontos disponíveis</div>
            </div>
          </div>
        </div>

        {/* Level card */}
        <div style={{ background: 'linear-gradient(135deg, rgba(13,32,16,0.8), rgba(12,28,28,0.8))',
          border: `1px solid ${level.color}30`, borderRadius: 16, padding: '24px 28px', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 36 }}>{level.emoji}</span>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700, color: level.color }}>{level.name}</div>
                <div style={{ fontSize: 13, color: 'rgba(241,245,249,0.4)', marginTop: 2 }}>
                  {level.next ? `${level.next - points} pts para o próximo nível` : '🏆 Nível máximo!'}
                </div>
              </div>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: level.color }}>{progress}% completo</div>
          </div>

          <div className="progress-bar" style={{ marginBottom: 20, height: 6 }}>
            <div className="progress-fill" style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${level.color}88, ${level.color})` }} />
          </div>

          {/* Level roadmap */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {LEVELS.map(l => {
              const reached = points >= l.min
              return (
                <div key={l.name} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px', borderRadius: 8,
                  background: reached ? `${l.color}12` : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${reached ? `${l.color}25` : 'rgba(255,255,255,0.06)'}`,
                  opacity: reached ? 1 : 0.5 }}>
                  <span style={{ fontSize: 14 }}>{l.emoji}</span>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: reached ? l.color : 'rgba(241,245,249,0.4)' }}>{l.name}</div>
                    <div style={{ fontSize: 10, color: 'rgba(241,245,249,0.25)' }}>{l.min}+ pts</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 14, marginBottom: 28 }}>
          {[
            { label: 'Pts ganhos', value: totalEarned, icon: Zap, color: '#4ade80' },
            { label: 'Enviados', value: userSubmissions.length, icon: Camera, color: '#60a5fa' },
            { label: 'Aprovados', value: approved, icon: CheckCircle, color: '#4ade80' },
            { label: 'Resgates', value: userRedemptions.length, icon: Gift, color: '#a78bfa' },
          ].map((s, i) => (
            <div key={i} className="stat-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 11, color: 'rgba(241,245,249,0.4)' }}>{s.label}</span>
                <s.icon size={14} color={s.color} />
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#f1f5f9', lineHeight: 1 }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Activity feed */}
        <div className="card-flat" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--border)', fontSize: 15, fontWeight: 600, color: '#f1f5f9' }}>
            Atividade recente
          </div>
          {activity.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 24px', color: 'rgba(241,245,249,0.3)', fontSize: 14 }}>
              Nenhuma atividade ainda
            </div>
          ) : activity.map((item, i) => {
            if (item.type === 'submission') {
              const cfg = STATUS[item.status]
              const Icon = cfg.icon
              return (
                <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 24px',
                  borderBottom: i < activity.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(96,165,250,0.1)', border: '1px solid rgba(96,165,250,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Camera size={16} color="#60a5fa" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: '#f1f5f9' }}>Envio de comprovante</div>
                    <div style={{ fontSize: 12, color: 'rgba(241,245,249,0.35)' }}>{item.category} · {item.date.toLocaleDateString('pt-BR')}</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3 }}>
                    <span className={`badge ${cfg.cls}`}><Icon size={10} /> {cfg.label}</span>
                    {item.status === 'approved' && <span style={{ fontSize: 11, fontWeight: 700, color: '#4ade80' }}>+{item.points} pts</span>}
                  </div>
                </div>
              )
            }
            return (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 24px',
                borderBottom: i < activity.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(167,139,250,0.1)', border: '1px solid rgba(167,139,250,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Gift size={16} color="#a78bfa" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: '#f1f5f9' }}>Resgate: {item.partnerName}</div>
                  <div style={{ fontSize: 12, color: 'rgba(241,245,249,0.35)' }}>{item.date.toLocaleDateString('pt-BR')} · código: {item.code}</div>
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#a78bfa' }}>{item.discount}% OFF</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
