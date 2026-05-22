import { Link } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import { Star, ArrowRight, Leaf, HandHeart, Zap } from 'lucide-react'

const CAT_COLORS = {
  'Alimentação': '#f97316',
  'Mercado':     '#60a5fa',
  'Serviços':    '#94a3b8',
  'Beleza':      '#f472b6',
  'Saúde':       '#4ade80',
}

export default function Partners() {
  const { partners, currentUser } = useApp()

  return (
    <div style={{ background: 'var(--bg-0)', minHeight: 'calc(100vh - 64px)' }}>
      {/* Hero */}
      <div style={{ position: 'relative', overflow: 'hidden', padding: '72px 0 60px', borderBottom: '1px solid var(--border)' }}>
        <div className="glow-orb" style={{ width: 500, height: 500, background: 'rgba(34,197,94,0.06)', top: -200, left: '50%', transform: 'translateX(-50%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(74,222,128,0.1)',
            border: '1px solid rgba(74,222,128,0.2)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', margin: '0 auto 20px' }}>
            <HandHeart size={26} color="#4ade80" />
          </div>
          <h1 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, color: '#f1f5f9',
            letterSpacing: '-0.025em', marginBottom: 12 }}>
            Parceiros da Comunidade
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(241,245,249,0.45)', maxWidth: 480, margin: '0 auto' }}>
            Estabelecimentos que apoiam o EcoPontos e oferecem descontos exclusivos para quem cuida do bairro.
          </p>
        </div>
      </div>

      <div className="container section">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 18 }}>
          {partners.map(p => {
            const accent = CAT_COLORS[p.category] || '#94a3b8'
            return (
              <div key={p.id} style={{ borderRadius: 18, overflow: 'hidden', background: 'var(--bg-card)',
                border: '1px solid var(--border)', transition: 'all 0.2s', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${accent}30`; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 12px 40px rgba(0,0,0,0.3)` }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}>
                {/* Top color bar */}
                <div style={{ height: 3, background: `linear-gradient(90deg, ${accent}, transparent)` }} />

                <div style={{ padding: '24px 24px 20px', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 52, marginBottom: 14, lineHeight: 1 }}>{p.icon}</div>
                  <h3 style={{ fontSize: 17, fontWeight: 600, color: '#f1f5f9', marginBottom: 6 }}>{p.name}</h3>
                  <span className="badge" style={{ background: `${accent}12`, color: accent, border: `1px solid ${accent}25`, fontSize: 11 }}>
                    {p.category}
                  </span>
                </div>

                <div style={{ padding: '18px 24px 22px' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginBottom: 18 }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 28, fontWeight: 800, color: '#4ade80', lineHeight: 1 }}>{p.discount}%</div>
                      <div style={{ fontSize: 11, color: 'rgba(241,245,249,0.3)', marginTop: 3 }}>de desconto</div>
                    </div>
                    <div style={{ width: 1, background: 'var(--border)' }} />
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'center' }}>
                        <Star size={14} color="#fbbf24" fill="#fbbf24" />
                        <span style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9', lineHeight: 1 }}>{p.pointsCost}</span>
                      </div>
                      <div style={{ fontSize: 11, color: 'rgba(241,245,249,0.3)', marginTop: 3 }}>pontos</div>
                    </div>
                  </div>

                  {currentUser ? (
                    <Link to="/resgatar" className="btn-primary" style={{ width: '100%', fontSize: 13, padding: '10px', justifyContent: 'center' }}>
                      <Zap size={14} /> Resgatar desconto
                    </Link>
                  ) : (
                    <Link to="/cadastro" className="btn-secondary" style={{ width: '100%', fontSize: 13, padding: '10px', justifyContent: 'center' }}>
                      Cadastre-se para resgatar
                    </Link>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div style={{ marginTop: 56, position: 'relative', overflow: 'hidden', borderRadius: 20,
          background: 'linear-gradient(135deg, rgba(34,197,94,0.07), rgba(16,185,129,0.04))',
          border: '1px solid rgba(74,222,128,0.15)', padding: '48px 40px', textAlign: 'center' }}>
          <div className="glow-orb" style={{ width: 300, height: 300, background: 'rgba(34,197,94,0.08)', top: -100, left: '50%', transform: 'translateX(-50%)' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(74,222,128,0.1)',
              border: '1px solid rgba(74,222,128,0.2)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', margin: '0 auto 20px' }}>
              <Leaf size={24} color="#4ade80" />
            </div>
            <h2 style={{ fontSize: 26, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.02em', marginBottom: 10 }}>
              Quer ser parceiro?
            </h2>
            <p style={{ fontSize: 14, color: 'rgba(241,245,249,0.45)', marginBottom: 24, maxWidth: 400, margin: '0 auto 24px' }}>
              Estabelecimentos locais que desejam participar do EcoPontos podem se cadastrar e atrair clientes da comunidade.
            </p>
            <Link to="/cadastro" className="btn-primary" style={{ fontSize: 14, padding: '12px 28px' }}>
              Quero ser parceiro <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
