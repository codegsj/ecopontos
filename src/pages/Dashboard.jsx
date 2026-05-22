import { Link } from 'react-router-dom'
import { useApp, getLevel, getLevelProgress } from '../contexts/AppContext'
import { Camera, Gift, Clock, CheckCircle, XCircle, ArrowRight, Zap, BarChart2 } from 'lucide-react'

const STATUS = {
  pending:  { label: 'Pendente',  cls: 'badge-yellow', icon: Clock },
  approved: { label: 'Aprovado',  cls: 'badge-green',  icon: CheckCircle },
  rejected: { label: 'Reprovado', cls: 'badge-red',    icon: XCircle },
}

export default function Dashboard() {
  const { currentUser, userSubmissions, getUserPoints, userRedemptions } = useApp()
  const points   = getUserPoints()
  const level    = getLevel(points)
  const progress = getLevelProgress(points)
  const approved = userSubmissions.filter(s => s.status === 'approved').length
  const pending  = userSubmissions.filter(s => s.status === 'pending').length
  const totalEarned = userSubmissions.filter(s => s.status === 'approved').reduce((a, s) => a + s.points, 0)
  const recent   = [...userSubmissions].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6)

  return (
    <div style={{ background: 'var(--bg-0)', minHeight: 'calc(100vh - 64px)', padding: '40px 0' }}>
      <div className="container">

        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.02em', marginBottom: 4 }}>
            Olá, {currentUser.name.split(' ')[0]} 👋
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(241,245,249,0.4)' }}>Seu painel de pontos e atividades</p>
        </div>

        {/* Points + level hero */}
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 20,
          background: 'linear-gradient(135deg, #0d2010 0%, #0a1a0d 50%, #0c1c1c 100%)',
          border: '1px solid rgba(74,222,128,0.2)', padding: '32px 36px', marginBottom: 24 }}>
          <div className="glow-orb" style={{ width: 300, height: 300, background: 'rgba(34,197,94,0.12)', top: -100, right: -50 }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20, marginBottom: 28 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <Zap size={16} color="#4ade80" />
                  <span style={{ fontSize: 13, color: '#4ade80', fontWeight: 500 }}>Pontos disponíveis</span>
                </div>
                <div style={{ fontSize: 56, fontWeight: 800, color: '#f1f5f9', lineHeight: 1, letterSpacing: '-0.03em' }}>
                  {points.toLocaleString()}
                </div>
                <div style={{ fontSize: 13, color: 'rgba(241,245,249,0.4)', marginTop: 6 }}>
                  {totalEarned} pts ganhos no total
                </div>
              </div>
              <Link to="/resgatar" className="btn-primary" style={{ fontSize: 14, padding: '12px 24px' }}>
                <Gift size={16} /> Resgatar
              </Link>
            </div>

            {/* Level section */}
            <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 14, padding: '16px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 22 }}>{level.emoji}</span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: level.color }}>{level.name}</div>
                    <div style={{ fontSize: 11, color: 'rgba(241,245,249,0.35)' }}>
                      {level.next ? `${level.next - points} pts para o próximo nível` : 'Nível máximo atingido!'}
                    </div>
                  </div>
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: level.color }}>{progress}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${level.color}88, ${level.color})` }} />
              </div>
              {level.next && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, color: 'rgba(241,245,249,0.25)' }}>
                  <span>{level.min} pts</span>
                  <span>{level.next} pts</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, marginBottom: 24 }}>
          {[
            { label: 'Envios totais', value: userSubmissions.length, icon: Camera, color: '#60a5fa' },
            { label: 'Aprovados',     value: approved,               icon: CheckCircle, color: '#4ade80' },
            { label: 'Pendentes',     value: pending,                icon: Clock,    color: '#fbbf24' },
            { label: 'Resgates',      value: userRedemptions.length, icon: Gift,     color: '#a78bfa' },
          ].map((s, i) => (
            <div key={i} className="stat-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 12, color: 'rgba(241,245,249,0.4)', fontWeight: 500 }}>{s.label}</span>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: `${s.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <s.icon size={15} color={s.color} />
                </div>
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#f1f5f9', lineHeight: 1 }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 24 }}>
          {[
            { to: '/enviar', icon: Camera, color: '#4ade80', bg: 'rgba(74,222,128,0.05)', border: 'rgba(74,222,128,0.15)', hoverBg: 'rgba(74,222,128,0.09)', label: 'Enviar foto', sub: '+100 pts por descarte' },
            { to: '/resgatar', icon: Gift, color: '#a78bfa', bg: 'rgba(167,139,250,0.05)', border: 'rgba(167,139,250,0.15)', hoverBg: 'rgba(167,139,250,0.09)', label: 'Resgatar pontos', sub: 'Ver descontos disponíveis' },
          ].map(a => (
            <Link key={a.to} to={a.to} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 16,
              background: a.bg, border: `1px solid ${a.border}`, borderRadius: 14, padding: '20px 24px', transition: 'all 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.background = a.hoverBg}
              onMouseLeave={e => e.currentTarget.style.background = a.bg}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: `${a.color}15`,
                border: `1px solid ${a.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <a.icon size={20} color={a.color} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#f1f5f9' }}>{a.label}</div>
                <div style={{ fontSize: 12, color: 'rgba(241,245,249,0.4)', marginTop: 2 }}>{a.sub}</div>
              </div>
              <ArrowRight size={16} color="rgba(241,245,249,0.3)" style={{ marginLeft: 'auto' }} />
            </Link>
          ))}
        </div>

        {/* Recent submissions */}
        <div className="card-flat" style={{ overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <BarChart2 size={17} color="rgba(241,245,249,0.4)" />
              <span style={{ fontSize: 15, fontWeight: 600, color: '#f1f5f9' }}>Envios recentes</span>
            </div>
            {pending > 0 && <span className="badge badge-yellow"><Clock size={11} /> {pending} pendente{pending > 1 ? 's' : ''}</span>}
          </div>

          {recent.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '56px 24px' }}>
              <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <Camera size={24} color="rgba(241,245,249,0.2)" />
              </div>
              <p style={{ fontSize: 15, fontWeight: 500, color: 'rgba(241,245,249,0.5)', marginBottom: 6 }}>Nenhum envio ainda</p>
              <p style={{ fontSize: 13, color: 'rgba(241,245,249,0.25)', marginBottom: 20 }}>Comece agora e ganhe seus primeiros pontos</p>
              <Link to="/enviar" className="btn-primary" style={{ fontSize: 13, padding: '10px 20px' }}>
                <Camera size={15} /> Enviar agora
              </Link>
            </div>
          ) : (
            recent.map((sub, i) => {
              const cfg = STATUS[sub.status]
              const Icon = cfg.icon
              return (
                <div key={sub.id} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 24px',
                  borderBottom: i < recent.length - 1 ? '1px solid var(--border)' : 'none', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                  onMouseLeave={e => e.currentTarget.style.background = ''}>
                  {sub.photoData ? (
                    <img src={sub.photoData} alt="" style={{ width: 48, height: 48, borderRadius: 10, objectFit: 'cover', border: '1px solid var(--border)', flexShrink: 0 }} />
                  ) : (
                    <div style={{ width: 48, height: 48, borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Camera size={18} color="rgba(241,245,249,0.2)" />
                    </div>
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 14, fontWeight: 500, color: '#f1f5f9', marginBottom: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {sub.description || 'Descarte registrado'}
                    </p>
                    <p style={{ fontSize: 12, color: 'rgba(241,245,249,0.35)' }}>{sub.category} · {new Date(sub.createdAt).toLocaleDateString('pt-BR')}</p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
                    <span className={`badge ${cfg.cls}`}><Icon size={11} /> {cfg.label}</span>
                    {sub.status === 'approved' && <span style={{ fontSize: 12, fontWeight: 700, color: '#4ade80' }}>+{sub.points} pts</span>}
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
