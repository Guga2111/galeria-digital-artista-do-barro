import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronLeft, Search, MapPin } from 'lucide-react'
import BottomNav from '../components/BottomNav'

interface Artwork {
  id: number
  title: string
  description: string | null
  artist_name: string
  image_url: string
  whatsapp_number: string
  category: string | null
  location: string | null
}

const FILTERS = ['Todas', 'Vasos', 'Esculturas', 'Utilitarios', 'Decorativos']

export default function Obras() {
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  const activeFilter = searchParams.get('category') || 'Todas'

  useEffect(() => {
    fetch('/api/artworks')
      .then((res) => res.json())
      .then(setArtworks)
      .finally(() => setLoading(false))
  }, [])

  const filtered = artworks.filter((a) => {
    const matchesFilter = activeFilter === 'Todas' || a.category === activeFilter
    const matchesSearch =
      !search ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.artist_name.toLowerCase().includes(search.toLowerCase()) ||
      (a.location?.toLowerCase().includes(search.toLowerCase()) ?? false)
    return matchesFilter && matchesSearch
  })

  const setFilter = (f: string) => {
    if (f === 'Todas') {
      searchParams.delete('category')
    } else {
      searchParams.set('category', f)
    }
    setSearchParams(searchParams)
  }

  return (
    <div className="min-h-screen bg-molda-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-molda-100 sticky top-0 z-10">
        <div className="px-5 py-4 flex items-center gap-4">
          <Link to="/" className="text-molda-700">
            <ChevronLeft className="w-6 h-6" strokeWidth={2} />
          </Link>
          <h1 className="flex-1 text-center font-display text-lg font-semibold text-molda-900">
            Obras cadastradas
          </h1>
          <div className="w-6" />
        </div>
      </header>

      {/* Search */}
      <div className="px-5 py-4">
        <div className="flex items-center gap-3 bg-white border border-molda-200 rounded-xl px-4 py-3">
          <Search className="w-5 h-5 text-molda-300 shrink-0" strokeWidth={2} />
          <input
            type="text"
            placeholder="Buscar obra..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-sm text-molda-900 placeholder:text-molda-300 outline-none"
          />
        </div>
      </div>

      {/* Filter chips */}
      <div className="flex gap-2 px-5 overflow-x-auto no-scrollbar pb-4">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeFilter === f
                ? 'bg-molda-500 text-white'
                : 'bg-white border border-molda-200 text-molda-600 hover:bg-molda-100'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="px-5 space-y-3">
        {loading ? (
          [1, 2, 3, 4].map((i) => (
            <div key={i} className="flex gap-4 bg-white rounded-2xl p-3 animate-pulse-soft">
              <div className="w-24 h-24 bg-molda-100 rounded-xl shrink-0" />
              <div className="flex-1 py-1 space-y-2">
                <div className="h-4 bg-molda-100 rounded-full w-3/4" />
                <div className="h-3 bg-molda-100 rounded-full w-1/2" />
                <div className="h-3 bg-molda-100 rounded-full w-2/3" />
              </div>
            </div>
          ))
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center animate-fade-in">
            <p className="text-molda-400">Nenhuma obra encontrada</p>
          </div>
        ) : (
          filtered.map((artwork, i) => (
            <Link
              key={artwork.id}
              to={`/artwork/${artwork.id}`}
              className="flex gap-4 bg-white rounded-2xl p-3 shadow-sm hover:shadow-md transition-shadow animate-fade-in"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <img
                src={artwork.image_url}
                alt={artwork.title}
                className="w-24 h-24 object-cover rounded-xl shrink-0 bg-molda-100"
                onError={(e) => {
                  const img = e.currentTarget
                  img.onerror = null
                  img.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect fill="%23e8ddd3" width="200" height="200"/><text x="100" y="90" text-anchor="middle" font-family="sans-serif" font-size="48" fill="%23b8a089">MOLDA</text><text x="100" y="120" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23b8a089">sem imagem</text></svg>')
                }}
              />
              <div className="flex-1 min-w-0 py-1">
                <h3 className="font-semibold text-molda-900 truncate">{artwork.title}</h3>
                {artwork.category && (
                  <span className="text-xs text-molda-500 font-medium">{artwork.category}</span>
                )}
                {artwork.location && (
                  <p className="text-xs text-molda-400 mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 shrink-0" strokeWidth={2} />
                    {artwork.location}
                  </p>
                )}
              </div>
            </Link>
          ))
        )}
      </div>

      <BottomNav />
    </div>
  )
}
