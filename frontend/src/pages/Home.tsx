import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, MapPin, Container, Shapes, CupSoda, Flame } from 'lucide-react'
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

const CATEGORIES = [
  { name: 'Vasos', icon: Container },
  { name: 'Esculturas', icon: Shapes },
  { name: 'Utilitarios', icon: CupSoda },
  { name: 'Decorativos', icon: Flame },
]

export default function Home() {
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/artworks')
      .then((res) => res.json())
      .then(setArtworks)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-molda-50 pb-20">
      {/* Header */}
      <header className="px-5 pt-6 pb-2">
        <div className="flex items-center justify-between mb-6">
          <img src="/logo.jpeg" alt="MOLDA" className="h-12 rounded-lg" />
        </div>

        <p className="text-molda-400 text-sm">Bem-vindo ao MOLDA</p>
        <h1 className="font-display text-2xl font-bold text-molda-900 leading-tight mt-1">
          Descubra historias moldadas pelas maos dos artesaos.
        </h1>

        {/* Search bar (visual) */}
        <Link
          to="/obras"
          className="mt-5 flex items-center gap-3 bg-white border border-molda-200 rounded-xl px-4 py-3"
        >
          <Search className="w-5 h-5 text-molda-300" strokeWidth={2} />
          <span className="text-molda-300 text-sm">Buscar obras, artistas ou cidades</span>
        </Link>
      </header>

      {/* Categories */}
      <section className="px-5 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold text-molda-900">Categorias</h2>
          <Link to="/obras" className="text-sm text-molda-500 font-medium">Ver todas</Link>
        </div>
        <div className="flex gap-3">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon
            return (
              <Link
                key={cat.name}
                to={`/obras?category=${cat.name}`}
                className={`flex flex-col items-center gap-2 min-w-[72px] py-3 px-2 rounded-xl text-xs font-medium transition-colors ${
                  i === 0
                    ? 'bg-molda-500 text-white'
                    : 'bg-white border border-molda-200 text-molda-700 hover:bg-molda-100'
                }`}
              >
                <Icon className="w-6 h-6" strokeWidth={1.5} />
                {cat.name}
              </Link>
            )
          })}
        </div>
      </section>

      {/* Highlights */}
      <section className="mt-8">
        <div className="flex items-center justify-between px-5 mb-4">
          <h2 className="font-display text-lg font-semibold text-molda-900">Destaques da semana</h2>
          <Link to="/obras" className="text-sm text-molda-500 font-medium">Ver todas</Link>
        </div>

        {loading ? (
          <div className="flex gap-4 px-5 overflow-x-auto no-scrollbar">
            {[1, 2, 3].map((i) => (
              <div key={i} className="min-w-[200px]">
                <div className="w-full h-56 bg-molda-100 rounded-2xl animate-pulse-soft" />
                <div className="mt-3 h-4 bg-molda-100 rounded-full w-3/4 animate-pulse-soft" />
                <div className="mt-2 h-3 bg-molda-100 rounded-full w-1/2 animate-pulse-soft" />
              </div>
            ))}
          </div>
        ) : artworks.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <p className="text-molda-400 text-sm mb-3">Nenhuma obra cadastrada ainda</p>
            <Link
              to="/admin"
              className="inline-block bg-molda-500 text-white px-5 py-2 rounded-full text-sm font-medium"
            >
              Adicionar obra
            </Link>
          </div>
        ) : (
          <div className="flex gap-4 px-5 overflow-x-auto no-scrollbar pb-2">
            {artworks.map((artwork, i) => (
              <Link
                key={artwork.id}
                to={`/artwork/${artwork.id}`}
                className="min-w-[200px] max-w-[200px] animate-fade-in"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={artwork.image_url}
                    alt={artwork.title}
                    className="w-full h-56 object-cover"
                  />
                </div>
                <h3 className="mt-3 font-medium text-molda-900 text-sm truncate">{artwork.title}</h3>
                {artwork.location && (
                  <p className="text-xs text-molda-400 mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3" strokeWidth={2} />
                    {artwork.location}
                  </p>
                )}
              </Link>
            ))}
          </div>
        )}
      </section>

      <BottomNav />
    </div>
  )
}
