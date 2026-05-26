import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Link } from 'react-router-dom'

export default function Admin() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    artist_name: '',
    image_url: '',
    whatsapp_number: '',
  })
  const [createdId, setCreatedId] = useState<number | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const res = await fetch('/api/artworks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setCreatedId(data.id)
    } catch {
      alert('Erro ao salvar obra.')
    } finally {
      setSubmitting(false)
    }
  }

  const artworkUrl = createdId
    ? `${window.location.origin}/artwork/${createdId}`
    : ''

  const resetForm = () => {
    setCreatedId(null)
    setForm({
      title: '',
      description: '',
      artist_name: '',
      image_url: '',
      whatsapp_number: '',
    })
  }

  const inputClass =
    'w-full border border-clay-200 rounded-xl px-4 py-3 text-clay-800 bg-white placeholder:text-clay-300 focus:outline-none focus:ring-2 focus:ring-clay-500 focus:border-transparent transition-shadow'

  return (
    <div className="min-h-screen bg-clay-50">
      <header className="bg-white/80 backdrop-blur-sm border-b border-clay-200 sticky top-0 z-10">
        <div className="max-w-xl mx-auto px-4 sm:px-6 py-5 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-serif font-bold text-clay-900">Nova Obra</h1>
            <p className="text-xs text-clay-400 mt-0.5">Painel administrativo</p>
          </div>
          <Link
            to="/"
            className="text-sm text-clay-500 hover:text-clay-800 border border-clay-200 px-4 py-2 rounded-full hover:bg-clay-100 transition-all"
          >
            Galeria
          </Link>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {createdId ? (
          <div className="bg-white rounded-2xl shadow-sm border border-clay-100 p-8 text-center animate-fade-in">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-green-50 flex items-center justify-center">
              <svg className="w-7 h-7 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <p className="text-clay-900 font-serif font-bold text-xl mb-1">
              Obra salva com sucesso!
            </p>
            <p className="text-clay-400 text-sm mb-8">
              Escaneie ou imprima o QR Code abaixo
            </p>
            <div className="inline-block p-4 bg-white rounded-2xl border border-clay-100 shadow-sm mb-4">
              <QRCodeSVG value={artworkUrl} size={180} level="H" />
            </div>
            <p className="text-xs text-clay-400 mb-8 break-all px-4">{artworkUrl}</p>
            <div className="flex gap-3 justify-center">
              <Link
                to={`/artwork/${createdId}`}
                className="text-sm text-clay-600 border border-clay-200 px-5 py-2.5 rounded-full hover:bg-clay-100 transition-colors"
              >
                Ver obra
              </Link>
              <button
                onClick={resetForm}
                className="text-sm bg-clay-800 text-white px-5 py-2.5 rounded-full hover:bg-clay-900 transition-colors"
              >
                Adicionar outra
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-sm border border-clay-100 p-6 sm:p-8 space-y-5 animate-fade-in"
          >
            <div>
              <label className="block text-sm font-medium text-clay-700 mb-1.5">
                Título da obra <span className="text-clay-300">*</span>
              </label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                placeholder="Ex: Vaso Rústico Colonial"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-clay-700 mb-1.5">
                Descrição
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                placeholder="Conte um pouco sobre a peça..."
                className={inputClass + ' resize-none'}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-clay-700 mb-1.5">
                Nome do artista <span className="text-clay-300">*</span>
              </label>
              <input
                name="artist_name"
                value={form.artist_name}
                onChange={handleChange}
                required
                placeholder="Ex: Maria da Cerâmica"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-clay-700 mb-1.5">
                URL da imagem <span className="text-clay-300">*</span>
              </label>
              <input
                name="image_url"
                value={form.image_url}
                onChange={handleChange}
                required
                type="url"
                placeholder="https://exemplo.com/foto.jpg"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-clay-700 mb-1.5">
                WhatsApp <span className="text-clay-300">*</span>
              </label>
              <input
                name="whatsapp_number"
                value={form.whatsapp_number}
                onChange={handleChange}
                required
                placeholder="5511999999999"
                className={inputClass}
              />
              <p className="text-xs text-clay-400 mt-1.5">Formato internacional, sem espaços ou traços</p>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-clay-800 text-white py-3.5 rounded-xl font-semibold hover:bg-clay-900 active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none mt-2"
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Salvando...
                </span>
              ) : (
                'Salvar obra'
              )}
            </button>
          </form>
        )}
      </main>
    </div>
  )
}
