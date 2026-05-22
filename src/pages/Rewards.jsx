import { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { useToast } from '../contexts/ToastContext'
import { Gift, Zap, CheckCircle, X, Star, History } from 'lucide-react'

export default function Rewards() {
  const { partners, getUserPoints, redeemReward, userRedemptions } = useApp()
  const { showToast } = useToast()
  const points = getUserPoints()
  const [modal, setModal] = useState(null)
  const [loading, setLoading] = useState(false)
  const [tab, setTab] = useState('rewards')

  async function handleRedeem(p) {
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const res = redeemReward(p.id)
    setLoading(false)
    setModal(null)
    if (res.error) { showToast(res.error, 'error'); return }
    showToast(`Desconto de ${p.discount}% em ${p.name} resgatado! Código: ${res.code}`, 'success')
  }

  return (
    <div style={{ background: 'var(--bg-0)', minHeight: 'calc(100vh - 64px)', padding: '40px 0' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 32 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.02em', marginBottom: 4 }}>Resgatar pontos</h1>
            <p style={{ fontSize: 14, color: 'rgba(241,245,249,0.4)' }}>Troque seus pontos por descontos nos parceiros</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8,
            background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.2)', borderRadius: 100, padding: '10px 18px' }}>
            <Zap size={16} color="#4ade80" />
            <span style={{ fontSize: 16, fontWeight: 700, color: '#4ade80' }}>{points.toLocaleString()}</span>
            <span style={{ fontSize: 13, color: 'rgba(74,222,128,0.6)' }}>pontos</span>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 28, background: 'rgba(255,255,255,0.03)',
          border: '1px solid var(--border)', borderRadius: 10, padding: 4, width: 'fit-content' }}>
          {[{ id: 'rewards', label: 'Descontos', icon: Gift }, { id: 'history', label: 'Histórico', icon: History }].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 7, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 500, transition: 'all 0.2s',
                background: tab === t.id ? 'rgba(255,255,255,0.08)' : 'transparent',
                color: tab === t.id ? '#f1f5f9' : 'rgba(241,245,249,0.45)' }}>
              <t.icon size={14} /> {t.label}
            </button>
          ))}
        </div>

        {tab === 'rewards' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {partners.map(p => {
              const can = points >= p.pointsCost
              return (
                <div key={p.id} style={{ borderRadius: 16, overflow: 'hidden', background: 'var(--bg-card)',
                  border: `1px solid ${can ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.04)'}`,
                  opacity: can ? 1 : 0.55, transition: 'all 0.2s' }}
                  onMouseEnter={e => can && (e.currentTarget.style.borderColor = 'rgba(74,222,128,0.25)')}
                  onMouseLeave={e => can && (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)')}>
                  <div style={{ height: 2, background: can ? 'linear-gradient(90deg, #22c55e, #4ade80)' : 'rgba(255,255,255,0.05)' }} />
                  <div style={{ padding: '22px 22px 20px', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 44, marginBottom: 10, lineHeight: 1 }}>{p.icon}</div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: '#f1f5f9', marginBottom: 3 }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: 'rgba(241,245,249,0.3)' }}>{p.category}</div>
                  </div>
                  <div style={{ padding: '16px 22px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                      <div>
                        <div style={{ fontSize: 26, fontWeight: 800, color: '#4ade80', lineHeight: 1 }}>{p.discount}%</div>
                        <div style={{ fontSize: 11, color: 'rgba(241,245,249,0.35)', marginTop: 2 }}>de desconto</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
                          <Star size={13} color="#fbbf24" fill="#fbbf24" />
                          <span style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>{p.pointsCost}</span>
                        </div>
                        <div style={{ fontSize: 11, color: 'rgba(241,245,249,0.35)', marginTop: 2 }}>pontos</div>
                      </div>
                    </div>
                    {can ? (
                      <button className="btn-primary" style={{ width: '100%', padding: '10px', fontSize: 13 }} onClick={() => setModal(p)}>
                        <Gift size={14} /> Resgatar agora
                      </button>
                    ) : (
                      <div style={{ width: '100%', padding: '10px', fontSize: 12, fontWeight: 500, textAlign: 'center',
                        background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', borderRadius: 8, color: 'rgba(241,245,249,0.35)' }}>
                        Faltam {p.pointsCost - points} pontos
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {tab === 'history' && (
          <div className="card-flat" style={{ overflow: 'hidden' }}>
            {userRedemptions.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '56px 24px' }}>
                <Gift size={36} color="rgba(241,245,249,0.15)" style={{ margin: '0 auto 14px', display: 'block' }} />
                <p style={{ fontSize: 14, color: 'rgba(241,245,249,0.35)' }}>Nenhum resgate realizado ainda</p>
              </div>
            ) : (
              [...userRedemptions].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((r, i, arr) => (
                <div key={r.id} style={{ display: 'flex', alignItems: 'center', padding: '16px 24px',
                  borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                  onMouseLeave={e => e.currentTarget.style.background = ''}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500, color: '#f1f5f9', marginBottom: 3 }}>{r.partnerName}</div>
                    <div style={{ fontSize: 12, color: 'rgba(241,245,249,0.35)' }}>{new Date(r.createdAt).toLocaleDateString('pt-BR')} · -{r.pointsCost} pts</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: '#a78bfa' }}>{r.discount}% OFF</div>
                    <code style={{ fontSize: 11, color: 'rgba(241,245,249,0.35)', letterSpacing: '0.05em' }}>{r.code}</code>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && setModal(null)}>
          <div className="modal">
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <div style={{ fontSize: 52, marginBottom: 12, lineHeight: 1 }}>{modal.icon}</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9', marginBottom: 5 }}>{modal.name}</h3>
              <p style={{ fontSize: 13, color: 'rgba(241,245,249,0.45)' }}>Confirmar resgate do desconto?</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
              borderRadius: 12, padding: '16px 20px', marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#4ade80' }}>{modal.discount}% OFF</div>
                <div style={{ fontSize: 12, color: 'rgba(241,245,249,0.4)', marginTop: 3 }}>Código único · uso imediato</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#f87171' }}>-{modal.pointsCost} pts</div>
                <div style={{ fontSize: 12, color: 'rgba(241,245,249,0.35)', marginTop: 2 }}>Saldo: {points}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setModal(null)}>Cancelar</button>
              <button className="btn-primary" style={{ flex: 1 }} disabled={loading} onClick={() => handleRedeem(modal)}>
                {loading ? 'Processando...' : <><Gift size={15} /> Confirmar</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
