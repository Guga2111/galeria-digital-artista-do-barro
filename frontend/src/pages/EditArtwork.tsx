import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ChevronLeft, Loader2, AlertCircle } from 'lucide-react'
import BottomNav from '../components/BottomNav'

const CATEGORIES = ['Vasos', 'Esculturas', 'Utilitarios', 'Decorativos']

export default function EditArtwork() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({
    title: '',
    description: '',
    artist_name: '',
    image_url: '',
    whatsapp_number: '',
    category: '',
    location: '',
  })

  useEffect(() => {
    fetch(`/api/artworks/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then((data) => {
        setForm({
          title: data.title,
          description: data.description || '',
          artist_name: data.artist_name,
          image_url: data.image_url,
          whatsapp_number: data.whatsapp_number,
          category: data.category || '',
          location: data.location || '',
        })
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [id])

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
      const res = await fetch(`/api/artworks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error()
      navigate(`/artwork/${id}`)
    } catch {
      alert('Erro ao atualizar obra.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    'w-full border border-molda-200 rounded-xl px-4 py-3 text-molda-800 bg-white placeholder:text-molda-300 focus:outline-none focus:ring-2 focus:ring-molda-500 focus:border-transparent transition-shadow text-sm'

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-molda-50">
        <div className="text-center animate-fade-in px-5">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-molda-100 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-molda-300" strokeWidth={1.5} />
          </div>
          <p className="text-molda-700 font-medium mb-1">Obra nao encontrada</p>
          <Link
            to="/obras"
            className="inline-block mt-4 text-molda-600 border border-molda-300 px-5 py-2 rounded-full text-sm hover:bg-molda-100 transition-colors"
          >
            Voltar as obras
          </Link>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-molda-50 pb-20">
        <header className="bg-white border-b border-molda-100 sticky top-0 z-10">
          <div className="px-5 py-4 flex items-center gap-4">
            <div className="w-6" />
            <h1 className="flex-1 text-center font-display text-lg font-semibold text-molda-900">
              Editar Obra
            </h1>
            <div className="w-6" />
          </div>
        </header>
        <main className="max-w-xl mx-auto px-5 py-6">
          <div className="bg-white rounded-2xl border border-molda-100 p-6 space-y-4 animate-pulse-soft">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i}>
                <div className="h-4 bg-molda-100 rounded-full w-1/3 mb-2" />
                <div className="h-11 bg-molda-100 rounded-xl" />
              </div>
            ))}
          </div>
        </main>
        <BottomNav />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-molda-50 pb-20">
      <header className="bg-white border-b border-molda-100 sticky top-0 z-10">
        <div className="px-5 py-4 flex items-center gap-4">
          <Link to={`/artwork/${id}`} className="text-molda-700">
            <ChevronLeft className="w-6 h-6" strokeWidth={2} />
          </Link>
          <h1 className="flex-1 text-center font-display text-lg font-semibold text-molda-900">
            Editar Obra
          </h1>
          <div className="w-6" />
        </div>
      </header>

      <main className="max-w-xl mx-auto px-5 py-6">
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
              'Salvar alteracoes'
            )}
          </button>
        </form>
      </main>

      <BottomNav />
    </div>
  )
}
