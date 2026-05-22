import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

const INITIAL_PARTNERS = [
  { id: 'p1', name: 'Padaria Pão Quente', category: 'Alimentação', discount: 10, pointsCost: 500, icon: '🍞', active: true },
  { id: 'p2', name: 'Mercado Bom Preço', category: 'Mercado', discount: 8, pointsCost: 400, icon: '🛒', active: true },
  { id: 'p3', name: 'Hortifruti Verde', category: 'Alimentação', discount: 12, pointsCost: 300, icon: '🥦', active: true },
  { id: 'p4', name: 'Auto Mecânica Silva', category: 'Serviços', discount: 15, pointsCost: 800, icon: '🔧', active: true },
  { id: 'p5', name: 'Salão Beleza Total', category: 'Beleza', discount: 20, pointsCost: 600, icon: '💇', active: true },
  { id: 'p6', name: 'Farmácia Saúde+', category: 'Saúde', discount: 5, pointsCost: 200, icon: '💊', active: true },
]

const INITIAL_USERS = [
  { id: 'admin1', name: 'Admin', email: 'admin@ecopontos.com', password: 'admin123', role: 'admin', points: 0, createdAt: new Date().toISOString() },
]

export const LEVELS = [
  { name: 'Eco Iniciante', emoji: '🌱', color: '#94a3b8', min: 0,    next: 200  },
  { name: 'Eco Guardião',  emoji: '🌿', color: '#60a5fa', min: 200,  next: 500  },
  { name: 'Eco Herói',     emoji: '🌳', color: '#4ade80', min: 500,  next: 1000 },
  { name: 'Eco Lenda',     emoji: '🏆', color: '#fbbf24', min: 1000, next: null },
]

export function getLevel(points) {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (points >= LEVELS[i].min) return LEVELS[i]
  }
  return LEVELS[0]
}

export function getLevelProgress(points) {
  const level = getLevel(points)
  if (!level.next) return 100
  return Math.round(((points - level.min) / (level.next - level.min)) * 100)
}

function loadFromStorage(key, fallback) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : fallback
  } catch { return fallback }
}

function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function getStorageMB() {
  let total = 0
  for (const key in localStorage) {
    if (Object.prototype.hasOwnProperty.call(localStorage, key)) {
      total += (localStorage[key].length * 2)
    }
  }
  return +(total / (1024 * 1024)).toFixed(2)
}

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => loadFromStorage('eco_currentUser', null))
  const [users, setUsers]             = useState(() => loadFromStorage('eco_users', INITIAL_USERS))
  const [submissions, setSubmissions] = useState(() => loadFromStorage('eco_submissions', []))
  const [redemptions, setRedemptions] = useState(() => loadFromStorage('eco_redemptions', []))
  const [partners] = useState(INITIAL_PARTNERS)

  useEffect(() => { saveToStorage('eco_users', users) }, [users])
  useEffect(() => { saveToStorage('eco_submissions', submissions) }, [submissions])
  useEffect(() => { saveToStorage('eco_redemptions', redemptions) }, [redemptions])
  useEffect(() => { saveToStorage('eco_currentUser', currentUser) }, [currentUser])

  function register({ name, email, password, role = 'morador' }) {
    if (users.find(u => u.email === email)) return { error: 'E-mail já cadastrado.' }
    const newUser = { id: `u${Date.now()}`, name, email, password, role, points: 0, createdAt: new Date().toISOString() }
    setUsers(prev => [...prev, newUser])
    setCurrentUser(newUser)
    return { success: true }
  }

  function login(email, password) {
    const user = users.find(u => u.email === email && u.password === password)
    if (!user) return { error: 'E-mail ou senha incorretos.' }
    setCurrentUser(user)
    return { success: true }
  }

  function logout() { setCurrentUser(null) }

  function updateProfile({ name }) {
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, name } : u))
    setCurrentUser(prev => ({ ...prev, name }))
    return { success: true }
  }

  function submitPhoto({ description, category, location, photoData }) {
    const sub = {
      id: `s${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      description, category, location, photoData,
      status: 'pending', points: 0,
      createdAt: new Date().toISOString(),
    }
    setSubmissions(prev => [...prev, sub])
    return sub
  }

  function getDailySubmissionCount() {
    const today = new Date().toDateString()
    return submissions.filter(s =>
      s.userId === currentUser?.id &&
      new Date(s.createdAt).toDateString() === today
    ).length
  }

  function approveSubmission(subId, points) {
    setSubmissions(prev => prev.map(s => s.id === subId ? { ...s, status: 'approved', points } : s))
    const sub = submissions.find(s => s.id === subId)
    if (sub) {
      setUsers(prev => prev.map(u => u.id === sub.userId ? { ...u, points: u.points + points } : u))
      if (currentUser?.id === sub.userId) {
        setCurrentUser(prev => ({ ...prev, points: prev.points + points }))
      }
    }
  }

  function rejectSubmission(subId) {
    setSubmissions(prev => prev.map(s => s.id === subId ? { ...s, status: 'rejected' } : s))
  }

  function redeemReward(partnerId) {
    const partner = partners.find(p => p.id === partnerId)
    if (!partner) return { error: 'Parceiro não encontrado.' }
    const freshUser = users.find(u => u.id === currentUser.id)
    if (!freshUser || freshUser.points < partner.pointsCost) return { error: 'Pontos insuficientes.' }
    const code = `ECO-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
    const redemption = {
      id: `r${Date.now()}`, userId: currentUser.id, userName: currentUser.name,
      partnerId, partnerName: partner.name, discount: partner.discount,
      pointsCost: partner.pointsCost, code, createdAt: new Date().toISOString(),
    }
    setRedemptions(prev => [...prev, redemption])
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, points: u.points - partner.pointsCost } : u))
    setCurrentUser(prev => ({ ...prev, points: prev.points - partner.pointsCost }))
    return { success: true, code, redemption }
  }

  function getUserPoints() {
    const fresh = users.find(u => u.id === currentUser?.id)
    return fresh?.points ?? currentUser?.points ?? 0
  }

  function getCommunityStats() {
    const approved = submissions.filter(s => s.status === 'approved')
    const totalPoints = approved.reduce((a, s) => a + s.points, 0)
    const moradores = users.filter(u => u.role === 'morador').length
    return {
      totalDescartes: approved.length,
      kgEvitados: +(approved.length * 2.5).toFixed(1),
      moradores,
      totalPontos: totalPoints,
    }
  }

  const userSubmissions   = submissions.filter(s => s.userId === currentUser?.id)
  const pendingSubmissions = submissions.filter(s => s.status === 'pending')
  const userRedemptions   = redemptions.filter(r => r.userId === currentUser?.id)
  const publicGallery     = submissions.filter(s => s.status === 'approved' && s.photoData).slice(-6).reverse()

  return (
    <AppContext.Provider value={{
      currentUser, users, submissions, partners, redemptions,
      userSubmissions, pendingSubmissions, userRedemptions, publicGallery,
      register, login, logout, updateProfile,
      submitPhoto, getDailySubmissionCount,
      approveSubmission, rejectSubmission, redeemReward,
      getUserPoints, getCommunityStats,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
