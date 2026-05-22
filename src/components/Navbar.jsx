import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useApp, getLevel } from '../contexts/AppContext'
import { Leaf, LogOut, Menu, X, Zap, UserCircle } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useToast } from '../contexts/ToastContext'

const NAV_LINKS = [
  { to: '/', label: 'Início' },
  { to: '/parceiros', label: 'Parceiros' },
]
const AUTH_LINKS = [
  { to: '/dashboard', label: 'Painel' },
  { to: '/enviar', label: 'Enviar' },
  { to: '/resgatar', label: 'Resgatar' },
]

export default function Navbar() {
  const { currentUser, logout, getUserPoints } = useApp()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false) }, [location.pathname])

  function handleLogout() {
    logout()
    showToast('Até logo! Sua sessão foi encerrada.', 'info')
    navigate('/')
  }

  const isActive = p => location.pathname === p
  const points = getUserPoints()
  const level = currentUser ? getLevel(points) : null

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 40,
      background: scrolled ? 'rgba(5,5,11,0.94)' : 'rgba(5,5,11,0.75)',
      backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
      borderBottom: `1px solid ${scrolled ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)'}`,
      transition: 'all 300ms ease',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', height: 64, gap: 8 }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', marginRight: 32, flexShrink: 0 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 16px rgba(34,197,94,0.4)' }}>
            <Leaf size={17} color="#fff" />
          </div>
          <span style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.02em' }}>EcoPontos</span>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }} className="desktop-nav">
          {NAV_LINKS.map(l => (
            <Link key={l.to} to={l.to} className={`nav-link ${isActive(l.to) ? 'active' : ''}`}
              style={isActive(l.to) ? { color: '#f1f5f9', background: 'rgba(255,255,255,0.06)' } : {}}>
              {l.label}
            </Link>
          ))}
          {currentUser && AUTH_LINKS.map(l => (
            <Link key={l.to} to={l.to} className={`nav-link ${isActive(l.to) ? 'active' : ''}`}
              style={isActive(l.to) ? { color: '#f1f5f9', background: 'rgba(255,255,255,0.06)' } : {}}>
              {l.label}
            </Link>
          ))}
          {currentUser?.role === 'admin' && (
            <Link to="/admin" className={`nav-link ${isActive('/admin') ? 'active' : ''}`}
              style={isActive('/admin') ? { color: '#fbbf24', background: 'rgba(251,191,36,0.06)' } : { color: '#fbbf24' }}>
              Admin
            </Link>
          )}
        </nav>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 'auto', flexShrink: 0 }} className="desktop-actions">
          {currentUser ? (
            <>
              {/* Points badge */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6,
                background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.2)',
                borderRadius: 100, padding: '5px 12px' }}>
                <Zap size={13} color="#4ade80" />
                <span style={{ fontSize: 13, fontWeight: 600, color: '#4ade80' }}>{points} pts</span>
              </div>

              {/* Level badge */}
              {level && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 5,
                  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 100, padding: '4px 10px', fontSize: 12, color: level.color, fontWeight: 500 }}>
                  <span>{level.emoji}</span>
                  <span style={{ display: 'none' }} className="level-name-lg">{level.name}</span>
                </div>
              )}

              {/* Profile link */}
              <Link to="/perfil" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 100, padding: '6px 14px 6px 10px', transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'}>
                <div style={{ width: 26, height: 26, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #22c55e, #0891b2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 700, color: '#fff' }}>
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: 13, fontWeight: 500, color: 'rgba(241,245,249,0.8)' }}>
                  {currentUser.name.split(' ')[0]}
                </span>
              </Link>

              <button onClick={handleLogout} className="btn-ghost" style={{ padding: '6px 10px' }}>
                <LogOut size={15} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">Entrar</Link>
              <Link to="/cadastro" className="btn-primary" style={{ padding: '8px 18px', fontSize: 13 }}>Cadastrar</Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(o => !o)} className="btn-ghost mobile-toggle" style={{ marginLeft: 'auto', padding: '8px' }}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: 'rgba(10,10,18,0.98)', backdropFilter: 'blur(24px)',
          borderTop: '1px solid rgba(255,255,255,0.06)', padding: '16px 20px 24px',
          display: 'flex', flexDirection: 'column', gap: 4, animation: 'fadeInUp 0.2s ease' }}>
          {[...NAV_LINKS, ...(currentUser ? AUTH_LINKS : [])].map(l => (
            <Link key={l.to} to={l.to} style={{ padding: '11px 14px', borderRadius: 10, textDecoration: 'none',
              color: isActive(l.to) ? '#f1f5f9' : 'rgba(241,245,249,0.6)',
              background: isActive(l.to) ? 'rgba(255,255,255,0.06)' : 'transparent',
              fontSize: 15, fontWeight: 500, transition: 'all 0.2s' }}>{l.label}</Link>
          ))}
          {currentUser?.role === 'admin' && (
            <Link to="/admin" style={{ padding: '11px 14px', borderRadius: 10, textDecoration: 'none', color: '#fbbf24', fontSize: 15, fontWeight: 500 }}>Admin</Link>
          )}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: 8, paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {currentUser ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ color: 'rgba(241,245,249,0.5)', fontSize: 13 }}>
                    {level?.emoji} {level?.name} · {currentUser.name}
                  </span>
                  <span style={{ color: '#4ade80', fontSize: 13, fontWeight: 600 }}>{points} pts</span>
                </div>
                <Link to="/perfil" className="btn-secondary" style={{ justifyContent: 'center' }}>
                  <UserCircle size={15} /> Meu perfil
                </Link>
                <button onClick={handleLogout} className="btn-danger">
                  <LogOut size={14} /> Sair da conta
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary" style={{ justifyContent: 'center' }}>Entrar</Link>
                <Link to="/cadastro" className="btn-primary" style={{ justifyContent: 'center' }}>Cadastrar grátis</Link>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) { .mobile-toggle { display: none !important; } .level-name-lg { display: inline !important; } }
        @media (max-width: 767px) { .desktop-nav { display: none !important; } .desktop-actions { display: none !important; } }
      `}</style>
    </header>
  )
}
