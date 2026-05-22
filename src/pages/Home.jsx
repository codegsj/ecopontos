import { Link } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import { Camera, Gift, CheckCircle, ArrowRight, Leaf, Star, Zap, Users, Shield, Globe, Target, Heart, Recycle, BookOpen } from 'lucide-react'

const STEPS = [
  {
    icon: Camera, label: 'Descarte correto', color: '#4ade80', bg: 'rgba(74,222,128,0.08)',
    desc: 'Realize o descarte correto do seu lixo, na lixeira, no ponto de coleta ou caçamba de entulho, e fotografe o momento como comprovante da sua ação.',
    details: ['Lixo doméstico em lixeiras', 'Entulho em caçambas regulares', 'Recicláveis nos pontos de coleta', 'Materiais especiais (pilhas, eletrônicos)'],
  },
  {
    icon: CheckCircle, label: 'Avaliação da equipe', color: '#60a5fa', bg: 'rgba(96,165,250,0.08)',
    desc: 'Após o envio, nossa equipe de moderação analisa a foto para confirmar que o descarte foi realizado de forma adequada. O processo é transparente e rápido.',
    details: ['Revisão feita por humanos', 'Feedback em até 24 horas', 'Critérios claros e justos', 'Histórico de envios no perfil'],
  },
  {
    icon: Gift, label: 'Resgate seus prêmios', color: '#a78bfa', bg: 'rgba(167,139,250,0.08)',
    desc: 'Com os pontos aprovados, acesse a loja de recompensas e resgate descontos exclusivos nos comércios parceiros do bairro. Cada ponto tem valor real.',
    details: ['Descontos de 5% a 20%', 'Parceiros locais do bairro', 'Código único gerado na hora', 'Sem prazo de validade dos pontos'],
  },
]

const FEATURES = [
  { icon: Zap,    title: 'Pontos instantâneos', desc: 'Crédito rápido após aprovação do comprovante.' },
  { icon: Shield, title: 'Verificação humana',  desc: 'Cada envio é revisado para garantir a veracidade.' },
  { icon: Users,  title: 'Comunidade unida',    desc: 'Moradores e comerciantes cooperando pelo bairro.' },
  { icon: Globe,  title: 'Impacto real',         desc: 'Alinhado com os ODS da ONU para cidades sustentáveis.' },
]

const ODS = [
  { num: '11', title: 'Cidades Sustentáveis', color: '#f97316' },
  { num: '12', title: 'Consumo Responsável',  color: '#eab308' },
  { num: '3',  title: 'Saúde e Bem-Estar',    color: '#22c55e' },
]

export default function Home() {
  const { currentUser, partners, getCommunityStats, publicGallery } = useApp()
  const stats = getCommunityStats()

  return (
    <div className="page" style={{ background: 'var(--bg-0)' }}>

      {/* ── HERO ── */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '100px 0 80px' }}>
        <div className="glow-orb" style={{ width: 600, height: 600, background: 'rgba(34,197,94,0.07)', top: -200, left: '50%', transform: 'translateX(-50%)' }} />
        <div className="glow-orb" style={{ width: 400, height: 400, background: 'rgba(96,165,250,0.05)', bottom: -100, right: -100 }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div className="animate-fade-up" style={{ display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.2)',
            borderRadius: 100, padding: '6px 14px', marginBottom: 32 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80' }} />
            <span style={{ fontSize: 13, fontWeight: 500, color: '#4ade80' }}>Projeto ativo no bairro</span>
          </div>
          <h1 className="animate-fade-up delay-100" style={{ fontSize: 'clamp(38px, 6vw, 68px)', fontWeight: 800,
            lineHeight: 1.08, letterSpacing: '-0.03em', color: '#f1f5f9', maxWidth: 800, margin: '0 auto 24px' }}>
            Cuide do bairro<br />
            <span className="gradient-text">Ganhe recompensas</span>
          </h1>
          <p className="animate-fade-up delay-200" style={{ fontSize: 'clamp(16px, 2vw, 19px)', color: 'rgba(241,245,249,0.55)',
            maxWidth: 520, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Descarte seu lixo corretamente, envie a foto e troque os pontos acumulados por descontos nos comércios da sua comunidade.
          </p>
          <div className="animate-fade-up delay-300" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            {currentUser ? (
              <Link to="/dashboard" className="btn-primary" style={{ fontSize: 15, padding: '12px 28px' }}>
                Meu painel <ArrowRight size={16} />
              </Link>
            ) : (
              <>
                <Link to="/cadastro" className="btn-primary" style={{ fontSize: 15, padding: '12px 28px' }}>
                  Começar grátis <ArrowRight size={16} />
                </Link>
                <Link to="/login" className="btn-secondary" style={{ fontSize: 15, padding: '12px 28px' }}>
                  Já tenho conta
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── COMMUNITY STATS ── */}
      <section style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--bg-1)', padding: '40px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 0, textAlign: 'center' }}>
            {[
              { value: stats.totalDescartes, label: 'descartes realizados', icon: '🗑️' },
              { value: `${stats.kgEvitados}kg`, label: 'lixo descartado corretamente', icon: '🌍' },
              { value: stats.moradores, label: 'moradores participando', icon: '👥' },
              { value: 6, label: 'parceiros ativos', icon: '🤝' },
            ].map((s, i, arr) => (
              <div key={i} style={{ padding: '16px 20px', borderRight: i < arr.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ fontSize: 11, marginBottom: 4 }}>{s.icon}</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: '#f1f5f9', lineHeight: 1, letterSpacing: '-0.02em' }}>{s.value}</div>
                <div style={{ fontSize: 11, color: 'rgba(241,245,249,0.35)', marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48, alignItems: 'center' }}>
            <div>
              <div className="section-label"><Target size={14} /> Sobre o projeto</div>
              <h2 style={{ fontSize: 'clamp(26px, 4vw, 36px)', fontWeight: 700, letterSpacing: '-0.025em', color: '#f1f5f9', marginBottom: 18, lineHeight: 1.2 }}>
                Um bairro mais limpo começa com cada morador
              </h2>
              <p style={{ fontSize: 15, color: 'rgba(241,245,249,0.5)', lineHeight: 1.8, marginBottom: 16 }}>
                O <strong style={{ color: '#4ade80' }}>EcoPontos</strong> é uma iniciativa comunitária que usa a gamificação para incentivar o descarte correto de resíduos. A ideia é simples: transformar um comportamento positivo em recompensa concreta.
              </p>
              <p style={{ fontSize: 15, color: 'rgba(241,245,249,0.5)', lineHeight: 1.8, marginBottom: 28 }}>
                Cada foto de descarte correto enviada é uma pequena vitória para a comunidade inteira — menos lixo nas ruas, mais consciência ambiental e mais recursos circulando nos comércios locais.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { icon: Recycle, text: 'Incentiva o descarte correto de forma contínua' },
                  { icon: Heart,   text: 'Fortalece os laços entre moradores e comércio local' },
                  { icon: Globe,   text: 'Contribui com as metas de sustentabilidade da ONU' },
                  { icon: BookOpen, text: 'Projeto de extensão universitária com impacto real' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(74,222,128,0.08)',
                      border: '1px solid rgba(74,222,128,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <item.icon size={15} color="#4ade80" />
                    </div>
                    <span style={{ fontSize: 14, color: 'rgba(241,245,249,0.6)' }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { title: 'O problema', color: '#f87171', bg: 'rgba(248,113,113,0.06)', border: 'rgba(248,113,113,0.2)',
                  text: 'O descarte inadequado de lixo é um dos principais problemas urbanos. Entulho nas calçadas, lixo fora das lixeiras e descarte irregular de materiais especiais geram custos, doenças e degradação ambiental.' },
                { title: 'Nossa solução', color: '#4ade80', bg: 'rgba(74,222,128,0.06)', border: 'rgba(74,222,128,0.2)',
                  text: 'Ao vincular o comportamento correto a uma recompensa imediata — descontos em comércios do próprio bairro — o EcoPontos cria um ciclo virtuoso onde todos ganham: moradores, comerciantes e o meio ambiente.' },
                { title: 'Quem participa', color: '#60a5fa', bg: 'rgba(96,165,250,0.06)', border: 'rgba(96,165,250,0.2)',
                  text: 'Qualquer morador pode se cadastrar gratuitamente. Comerciantes locais se tornam parceiros oferecendo descontos. A equipe de moderação valida os envios para garantir a integridade do sistema.' },
              ].map((card, i) => (
                <div key={i} style={{ padding: '20px 22px', borderRadius: 14, background: card.bg, border: `1px solid ${card.border}` }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: card.color, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>{card.title}</div>
                  <p style={{ fontSize: 13, color: 'rgba(241,245,249,0.5)', lineHeight: 1.7, margin: 0 }}>{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="section" style={{ background: 'var(--bg-1)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="section-label"><Leaf size={14} /> Como funciona</div>
            <h2 style={{ fontSize: 'clamp(26px, 4vw, 38px)', fontWeight: 700, letterSpacing: '-0.025em', color: '#f1f5f9', marginBottom: 12, margin: 0 }}>
              Três passos simples
            </h2>
            <p style={{ fontSize: 15, color: 'rgba(241,245,249,0.4)', maxWidth: 480, margin: '12px auto 0' }}>
              Do descarte ao desconto em minutos. Veja como é fácil participar.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {STEPS.map((s, i) => (
              <div key={i} className="card" style={{ padding: 32, position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                  background: `linear-gradient(90deg, transparent, ${s.color}, transparent)` }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: s.bg,
                    border: `1px solid ${s.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <s.icon size={22} color={s.color} />
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: `${s.color}20`, lineHeight: 1, letterSpacing: '-0.04em' }}>0{i + 1}</div>
                </div>
                <div style={{ fontSize: 11, fontWeight: 600, color: s.color, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>Passo {i + 1}</div>
                <h3 style={{ fontSize: 18, fontWeight: 600, color: '#f1f5f9', marginBottom: 10 }}>{s.label}</h3>
                <p style={{ fontSize: 14, color: 'rgba(241,245,249,0.5)', lineHeight: 1.7, marginBottom: 20 }}>{s.desc}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {s.details.map((d, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 5, height: 5, borderRadius: '50%', background: s.color, flexShrink: 0, opacity: 0.7 }} />
                      <span style={{ fontSize: 12, color: 'rgba(241,245,249,0.4)' }}>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PUBLIC GALLERY ── */}
      {publicGallery.length > 0 && (
        <section className="section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <div className="section-label"><Camera size={14} /> Comunidade em ação</div>
              <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 34px)', fontWeight: 700, letterSpacing: '-0.025em', color: '#f1f5f9', margin: 0 }}>
                Descartes aprovados recentemente
              </h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
              {publicGallery.map(sub => (
                <div key={sub.id} style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)',
                  background: 'var(--bg-card)', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(74,222,128,0.25)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = '' }}>
                  <img src={sub.photoData} alt="descarte" style={{ width: '100%', height: 140, objectFit: 'cover', display: 'block' }} />
                  <div style={{ padding: '12px 14px' }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: '#f1f5f9', marginBottom: 4 }}>
                      {sub.userName.split(' ')[0]}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 11, color: 'rgba(241,245,249,0.35)' }}>{sub.category}</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: '#4ade80' }}>+{sub.points} pts</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── PARTNERS ── */}
      <section className="section" style={{ background: publicGallery.length > 0 ? 'var(--bg-1)' : undefined }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="section-label"><Star size={14} /> Parceiros</div>
              <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 34px)', fontWeight: 700, letterSpacing: '-0.025em', color: '#f1f5f9', margin: 0 }}>
                Comércios do bairro
              </h2>
            </div>
            <Link to="/parceiros" className="btn-secondary" style={{ fontSize: 13 }}>
              Ver todos <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 14 }}>
            {partners.map(p => (
              <div key={p.id} className="card" style={{ padding: '22px 18px', textAlign: 'center', cursor: 'default' }}>
                <div style={{ fontSize: 36, marginBottom: 10, lineHeight: 1 }}>{p.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#f1f5f9', marginBottom: 4, lineHeight: 1.3 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: 'rgba(241,245,249,0.35)', marginBottom: 12 }}>{p.category}</div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4,
                  background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.18)', borderRadius: 100, padding: '3px 10px' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#4ade80' }}>{p.discount}% OFF</span>
                </div>
                <div style={{ fontSize: 11, color: 'rgba(241,245,249,0.3)', marginTop: 6 }}>{p.pointsCost} pontos</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="section" style={{ background: 'var(--bg-1)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div className="section-label"><Zap size={14} /> Diferenciais</div>
            <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 34px)', fontWeight: 700, letterSpacing: '-0.025em', color: '#f1f5f9', margin: 0 }}>
              Por que funciona
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {FEATURES.map((f, i) => (
              <div key={i} style={{ padding: '24px', borderRadius: 12, border: '1px solid var(--border)', display: 'flex', gap: 16, alignItems: 'flex-start', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(74,222,128,0.2)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = '' }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(74,222,128,0.08)',
                  border: '1px solid rgba(74,222,128,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <f.icon size={18} color="#4ade80" />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#f1f5f9', marginBottom: 5 }}>{f.title}</div>
                  <div style={{ fontSize: 13, color: 'rgba(241,245,249,0.45)', lineHeight: 1.6 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ODS ── */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label"><Globe size={14} /> ONU / ODS</div>
            <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 34px)', fontWeight: 700, letterSpacing: '-0.025em', color: '#f1f5f9', marginBottom: 12 }}>
              Objetivos de Desenvolvimento Sustentável
            </h2>
            <p style={{ fontSize: 15, color: 'rgba(241,245,249,0.45)', maxWidth: 480, margin: '0 auto' }}>
              Este projeto se alinha com as metas globais da ONU para um mundo mais sustentável.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            {ODS.map(o => (
              <div key={o.num} style={{ padding: '20px 28px', borderRadius: 14,
                border: `1px solid ${o.color}30`, background: `${o.color}08`, textAlign: 'center', minWidth: 200 }}>
                <div style={{ fontSize: 32, fontWeight: 800, color: o.color, lineHeight: 1 }}>ODS {o.num}</div>
                <div style={{ fontSize: 13, color: 'rgba(241,245,249,0.5)', marginTop: 8 }}>{o.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      {!currentUser && (
        <section className="section" style={{ background: 'var(--bg-1)' }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <div style={{ maxWidth: 560, margin: '0 auto',
              background: 'linear-gradient(135deg, rgba(34,197,94,0.08), rgba(96,165,250,0.05))',
              border: '1px solid rgba(74,222,128,0.15)', borderRadius: 24, padding: '56px 40px' }}>
              <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(74,222,128,0.1)',
                border: '1px solid rgba(74,222,128,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                <Leaf size={26} color="#4ade80" />
              </div>
              <h2 style={{ fontSize: 28, fontWeight: 700, color: '#f1f5f9', marginBottom: 12, letterSpacing: '-0.02em' }}>
                Faça parte da mudança
              </h2>
              <p style={{ fontSize: 15, color: 'rgba(241,245,249,0.5)', marginBottom: 28, lineHeight: 1.7 }}>
                Cadastre-se gratuitamente e comece a transformar seu hábito de descarte em recompensas reais.
              </p>
              <Link to="/cadastro" className="btn-primary" style={{ fontSize: 15, padding: '12px 32px' }}>
                Criar minha conta grátis <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '28px 0', background: 'var(--bg-0)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 24, height: 24, borderRadius: 6, background: 'linear-gradient(135deg, #22c55e, #16a34a)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Leaf size={13} color="#fff" />
            </div>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'rgba(241,245,249,0.7)' }}>EcoPontos</span>
          </div>
          <p style={{ fontSize: 12, color: 'rgba(241,245,249,0.3)', textAlign: 'center' }}>
            Projeto de Extensão · CST em Análise e Desenvolvimento de Sistemas · Anhanguera
          </p>
          <p style={{ fontSize: 12, color: 'rgba(241,245,249,0.25)' }}>© 2025</p>
        </div>
      </footer>
    </div>
  )
}
