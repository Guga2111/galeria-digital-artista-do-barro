import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

interface Artwork {
  id: number
  title: string
  description: string | null
  artist_name: string
  image_url: string
  whatsapp_number: string
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
      <div className="w-full h-72 bg-clay-100 animate-pulse-soft" />
      <div className="p-5">
        <div className="h-5 bg-clay-100 rounded-full w-3/4 mb-3 animate-pulse-soft" />
        <div className="h-4 bg-clay-100 rounded-full w-1/2 animate-pulse-soft" />
      </div>
    </div>
  )
}

export default function Gallery() {
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/artworks')
      .then((res) => res.json())
      .then(setArtworks)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-clay-50">
      <header className="bg-white/80 backdrop-blur-sm border-b border-clay-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex justify-between items-center">
          <div>
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-clay-900 tracking-tight">
              Artista do Barro
            </h1>
            <p className="text-xs text-clay-400 mt-0.5 hidden sm:block">Galeria Digital</p>
          </div>
          <Link
            to="/admin"
            className="text-sm text-clay-500 hover:text-clay-800 border border-clay-200 px-4 py-2 rounded-full hover:bg-clay-100 transition-all"
          >
            + Nova obra
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
          </div>
        ) : artworks.length === 0 ? (
          <div className="text-center py-20 animate-fade-in">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-clay-100 flex items-center justify-center">
              <svg className="w-10 h-10 text-clay-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
              </svg>
            </div>
            <p className="text-clay-500 text-lg mb-2">Nenhuma obra cadastrada ainda</p>
            <p className="text-clay-400 text-sm mb-6">Comece adicionando sua primeira peça</p>
            <Link
              to="/admin"
              className="inline-block bg-clay-700 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-clay-800 transition-colors"
            >
              Adicionar obra
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {artworks.map((artwork, i) => (
              <Link
                key={artwork.id}
                to={`/artwork/${artwork.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="overflow-hidden">
                  <img
                    src={artwork.image_url}
                    alt={artwork.title}
                    className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h2 className="font-serif font-semibold text-clay-900 text-lg">{artwork.title}</h2>
                  <p className="text-sm text-clay-400 mt-1">por {artwork.artist_name}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
