import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Link } from 'react-router-dom'
import { ChevronLeft, Check, Loader2 } from 'lucide-react'
import BottomNav from '../components/BottomNav'

const CATEGORIES = ['Vasos', 'Esculturas', 'Utilitarios', 'Decorativos']

export default function Admin() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    artist_name: '',
    image_url: '',
    whatsapp_number: '',
    category: '',
    location: '',
  })
  const [createdId, setCreatedId] = useState<number | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const payload = {
        ...form,
        category: form.category || null,
        location: form.location || null,
      }
      const res = await fetch('/api/artworks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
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
      category: '',
      location: '',
    })
  }

  const inputClass =
    'w-full border border-molda-200 rounded-xl px-4 py-3 text-molda-800 bg-white placeholder:text-molda-300 focus:outline-none focus:ring-2 focus:ring-molda-500 focus:border-transparent transition-shadow text-sm'

  return (
    <div className="min-h-screen bg-molda-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-molda-100 sticky top-0 z-10">
        <div className="px-5 py-4 flex items-center gap-4">
          <Link to="/" className="text-molda-700">
            <ChevronLeft className="w-6 h-6" strokeWidth={2} />
          </Link>
          <h1 className="flex-1 text-center font-display text-lg font-semibold text-molda-900">
            Adicionar Obra
          </h1>
          <div className="w-6" />
        </div>
      </header>

      <main className="max-w-xl mx-auto px-5 py-6">
        {createdId ? (
          <div className="bg-white rounded-2xl border border-molda-100 p-8 text-center animate-fade-in-up">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-green-50 flex items-center justify-center">
              <Check className="w-7 h-7 text-green-500" strokeWidth={2} />
            </div>
            <p className="font-display text-xl font-bold text-molda-900 mb-1">
              Obra salva com sucesso!
            </p>
            <p className="text-molda-400 text-sm mb-8">
              Escaneie ou imprima o QR Code abaixo
            </p>
            <div className="inline-block p-4 bg-white rounded-2xl border border-molda-100 shadow-sm mb-4">
              <QRCodeSVG value={artworkUrl} size={180} level="H" />
            </div>
            <p className="text-xs text-molda-400 mb-8 break-all px-4">{artworkUrl}</p>
            <div className="flex gap-3 justify-center">
              <Link
                to={`/artwork/${createdId}`}
                className="text-sm text-molda-600 border border-molda-200 px-5 py-2.5 rounded-full hover:bg-molda-100 transition-colors"
              >
                Ver obra
              </Link>
              <button
                onClick={resetForm}
                className="text-sm bg-molda-500 text-white px-5 py-2.5 rounded-full hover:bg-molda-600 transition-colors"
              >
                Adicionar outra
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-molda-100 p-6 space-y-4 animate-fade-in"
          >
            <div>
              <label className="block text-sm font-medium text-molda-700 mb-1.5">
                Titulo da obra <span className="text-molda-300">*</span>
              </label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                placeholder="Ex: Vaso Rustico Colonial"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-molda-700 mb-1.5">
                Categoria
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Selecione uma categoria</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-molda-700 mb-1.5">
                Localizacao
              </label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Ex: Recife, PE"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-molda-700 mb-1.5">
                Historia da obra
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                placeholder="Conte a historia por tras desta peca..."
                className={inputClass + ' resize-none'}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-molda-700 mb-1.5">
                Nome do artista <span className="text-molda-300">*</span>
              </label>
              <input
                name="artist_name"
                value={form.artist_name}
                onChange={handleChange}
                required
                placeholder="Ex: Maria da Ceramica"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-molda-700 mb-1.5">
                URL da imagem <span className="text-molda-300">*</span>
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
              <label className="block text-sm font-medium text-molda-700 mb-1.5">
                WhatsApp <span className="text-molda-300">*</span>
              </label>
              <input
                name="whatsapp_number"
                value={form.whatsapp_number}
                onChange={handleChange}
                required
                placeholder="5511999999999"
                className={inputClass}
              />
              <p className="text-xs text-molda-400 mt-1.5">Formato internacional, sem espacos ou tracos</p>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-molda-500 text-white py-3.5 rounded-xl font-semibold hover:bg-molda-600 active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none mt-2"
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" strokeWidth={2} />
                  Salvando...
                </span>
              ) : (
                'Salvar obra'
              )}
            </button>
          </form>
        )}
      </main>

      <BottomNav />
    </div>
  )
}
