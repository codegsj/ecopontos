import { Link } from 'react-router-dom'
import { ArrowLeft, Leaf } from 'lucide-react'

export default function NotFound() {
  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: 'var(--bg-0)', padding: 24, position: 'relative', overflow: 'hidden' }}>
      <div className="glow-orb" style={{ width: 400, height: 400, background: 'rgba(34,197,94,0.05)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
      <div className="animate-fade-up" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: 96, fontWeight: 900, lineHeight: 1, letterSpacing: '-0.05em',
          background: 'linear-gradient(135deg, rgba(241,245,249,0.15), rgba(241,245,249,0.04))',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          backgroundClip: 'text', marginBottom: 8 }}>404</div>
        <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(74,222,128,0.1)',
          border: '1px solid rgba(74,222,128,0.2)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', margin: '0 auto 20px' }}>
          <Leaf size={24} color="#4ade80" />
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.02em', marginBottom: 10 }}>
          Página não encontrada
        </h1>
        <p style={{ fontSize: 14, color: 'rgba(241,245,249,0.4)', marginBottom: 32, maxWidth: 320, margin: '0 auto 32px' }}>
          Esta página não existe ou foi removida. Volte para continuar usando o EcoPontos.
        </p>
        <Link to="/" className="btn-primary" style={{ fontSize: 14, padding: '11px 24px' }}>
          <ArrowLeft size={15} /> Voltar para o início
        </Link>
      </div>
    </div>
  )
}
