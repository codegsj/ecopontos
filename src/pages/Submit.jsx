import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp, getStorageMB } from '../contexts/AppContext'
import { useToast } from '../contexts/ToastContext'
import { Camera, Upload, CheckCircle, MapPin, FileText, Zap, Trash2, AlertTriangle } from 'lucide-react'

const CATEGORIES = [
  { value: 'organico',   label: 'Orgânico',  emoji: '🗑️', desc: 'Restos de comida' },
  { value: 'reciclavel', label: 'Reciclável', emoji: '♻️', desc: 'Plástico, papel, vidro' },
  { value: 'entulho',    label: 'Entulho',    emoji: '🧱', desc: 'Caçamba, construção' },
  { value: 'especial',   label: 'Especial',   emoji: '⚠️', desc: 'Pilhas, eletrônicos' },
]

const DAILY_LIMIT = 5

function compressImage(file, maxW = 900) {
  return new Promise(resolve => {
    const reader = new FileReader()
    reader.onload = e => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const scale = Math.min(1, maxW / img.width)
        canvas.width = img.width * scale
        canvas.height = img.height * scale
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.72))
      }
      img.src = e.target.result
    }
    reader.readAsDataURL(file)
  })
}

export default function Submit() {
  const { submitPhoto, getDailySubmissionCount } = useApp()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const fileRef = useRef()
  const [form, setForm] = useState({ description: '', category: '', location: '' })
  const [photo, setPhoto] = useState(null)
  const [preview, setPreview] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)

  const dailyCount = getDailySubmissionCount()
  const dailyRemaining = DAILY_LIMIT - dailyCount
  const storageMB = getStorageMB()
  const storageWarning = storageMB > 4

  async function processFile(file) {
    if (!file?.type.startsWith('image/')) { setError('Selecione uma imagem válida.'); return }
    setError('')
    const compressed = await compressImage(file)
    setPreview(compressed); setPhoto(compressed)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (dailyRemaining <= 0) { setError(`Limite diário de ${DAILY_LIMIT} envios atingido. Tente novamente amanhã.`); return }
    if (!photo) { setError('Adicione uma foto do descarte.'); return }
    if (!form.category) { setError('Selecione a categoria do resíduo.'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    submitPhoto({ ...form, photoData: photo })
    setLoading(false)
    showToast('Comprovante enviado! Aguarde a aprovação.', 'success')
    setSubmitted(true)
  }

  if (submitted) return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, background: 'var(--bg-0)' }}>
      <div className="animate-fade-up" style={{ textAlign: 'center', maxWidth: 400 }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(74,222,128,0.1)',
          border: '1px solid rgba(74,222,128,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
          <CheckCircle size={38} color="#4ade80" />
        </div>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: '#f1f5f9', marginBottom: 10, letterSpacing: '-0.02em' }}>Envio recebido!</h2>
        <p style={{ fontSize: 14, color: 'rgba(241,245,249,0.45)', marginBottom: 32, lineHeight: 1.7 }}>
          Sua foto foi enviada. Após avaliação da equipe, os pontos serão creditados automaticamente.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={() => { setSubmitted(false); setPhoto(null); setPreview(null); setForm({ description: '', category: '', location: '' }) }}>
            Novo envio
          </button>
          <button className="btn-secondary" onClick={() => navigate('/dashboard')}>Ver painel</button>
        </div>
      </div>
    </div>
  )

  return (
    <div style={{ background: 'var(--bg-0)', minHeight: 'calc(100vh - 64px)', padding: '40px 0' }}>
      <div className="container" style={{ maxWidth: 680 }}>
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.02em', marginBottom: 4 }}>Enviar comprovante</h1>
          <p style={{ fontSize: 14, color: 'rgba(241,245,249,0.4)' }}>Registre seu descarte correto e ganhe pontos</p>
        </div>

        {/* Daily limit indicator */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
          background: dailyRemaining > 0 ? 'rgba(74,222,128,0.05)' : 'rgba(239,68,68,0.07)',
          border: `1px solid ${dailyRemaining > 0 ? 'rgba(74,222,128,0.15)' : 'rgba(239,68,68,0.2)'}`,
          borderRadius: 12, padding: '14px 18px', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Zap size={16} color={dailyRemaining > 0 ? '#4ade80' : '#f87171'} />
            <div>
              <span style={{ fontSize: 13, fontWeight: 600, color: dailyRemaining > 0 ? '#4ade80' : '#f87171' }}>
                {dailyRemaining > 0 ? `Ganhe até 150 pontos por envio` : 'Limite diário atingido'}
              </span>
              <span style={{ fontSize: 12, color: 'rgba(241,245,249,0.35)', marginLeft: 8 }}>
                · {dailyRemaining > 0 ? 'após aprovação' : 'tente novamente amanhã'}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            {Array.from({ length: DAILY_LIMIT }).map((_, i) => (
              <div key={i} style={{ width: 8, height: 8, borderRadius: '50%',
                background: i < dailyCount ? '#4ade80' : 'rgba(255,255,255,0.1)' }} />
            ))}
          </div>
        </div>

        {/* Storage warning */}
        {storageWarning && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10,
            background: 'rgba(251,191,36,0.07)', border: '1px solid rgba(251,191,36,0.2)',
            borderRadius: 10, padding: '12px 16px', marginBottom: 20, fontSize: 13, color: '#fbbf24' }}>
            <AlertTriangle size={16} color="#fbbf24" />
            <span>Armazenamento quase cheio ({storageMB}MB / 5MB). Considere limpar envios antigos.</span>
          </div>
        )}

        {error && (
          <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
            borderRadius: 8, padding: '11px 14px', marginBottom: 20, fontSize: 13, color: '#f87171' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Photo */}
          <div className="card-flat" style={{ padding: 24 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: 'rgba(241,245,249,0.7)', marginBottom: 14 }}>
              <Camera size={15} color="#4ade80" /> Foto do descarte *
            </label>
            {preview ? (
              <div style={{ position: 'relative' }}>
                <img src={preview} alt="preview" style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: 10, border: '1px solid var(--border)' }} />
                <button type="button" onClick={() => { setPreview(null); setPhoto(null) }}
                  style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(0,0,0,0.7)',
                    border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '6px 12px',
                    color: '#f87171', fontSize: 12, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Trash2 size={13} /> Trocar
                </button>
              </div>
            ) : (
              <div className="upload-zone"
                style={{ padding: '40px 24px', textAlign: 'center',
                  background: dragging ? 'rgba(74,222,128,0.04)' : 'transparent',
                  borderColor: dragging ? 'rgba(74,222,128,0.4)' : undefined }}
                onClick={() => fileRef.current.click()}
                onDragOver={e => { e.preventDefault(); setDragging(true) }}
                onDragLeave={() => setDragging(false)}
                onDrop={e => { e.preventDefault(); setDragging(false); processFile(e.dataTransfer.files[0]) }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <Upload size={22} color="rgba(241,245,249,0.35)" />
                </div>
                <p style={{ fontSize: 14, fontWeight: 500, color: 'rgba(241,245,249,0.6)', marginBottom: 5 }}>Clique ou arraste a foto aqui</p>
                <p style={{ fontSize: 12, color: 'rgba(241,245,249,0.25)' }}>JPG, PNG, WEBP · máx. 10 MB</p>
              </div>
            )}
            <input ref={fileRef} type="file" accept="image/*" capture="environment"
              onChange={e => processFile(e.target.files[0])} style={{ display: 'none' }} />
          </div>

          {/* Category */}
          <div className="card-flat" style={{ padding: 24 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'rgba(241,245,249,0.7)', marginBottom: 14 }}>
              Tipo de resíduo *
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
              {CATEGORIES.map(cat => (
                <label key={cat.value} style={{ cursor: 'pointer', borderRadius: 10, padding: '14px 16px',
                  background: form.category === cat.value ? 'rgba(74,222,128,0.07)' : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${form.category === cat.value ? 'rgba(74,222,128,0.3)' : 'rgba(255,255,255,0.06)'}`,
                  transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <input type="radio" name="cat" value={cat.value} checked={form.category === cat.value}
                    onChange={e => setForm(f => ({ ...f, category: e.target.value }))} style={{ display: 'none' }} />
                  <span style={{ fontSize: 24, lineHeight: 1 }}>{cat.emoji}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: form.category === cat.value ? '#f1f5f9' : 'rgba(241,245,249,0.6)' }}>{cat.label}</div>
                    <div style={{ fontSize: 11, color: 'rgba(241,245,249,0.3)', marginTop: 2 }}>{cat.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="card-flat" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, fontWeight: 600, color: 'rgba(241,245,249,0.7)', marginBottom: 9 }}>
                <MapPin size={13} color="#4ade80" /> Localização
              </label>
              <input className="input" type="text" placeholder="Ex: Rua das Flores, 123"
                value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} />
            </div>
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, fontWeight: 600, color: 'rgba(241,245,249,0.7)', marginBottom: 9 }}>
                <FileText size={13} color="#4ade80" /> Descrição
              </label>
              <textarea className="input" rows={3} placeholder="Descreva brevemente o que foi descartado..."
                value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                style={{ resize: 'none', paddingTop: 11 }} />
            </div>
          </div>

          <button type="submit" disabled={loading || dailyRemaining <= 0} className="btn-primary"
            style={{ fontSize: 15, padding: '14px', opacity: (loading || dailyRemaining <= 0) ? 0.6 : 1 }}>
            {loading ? 'Enviando...' : <><Upload size={17} /> Enviar comprovante</>}
          </button>
        </form>
      </div>
    </div>
  )
}
