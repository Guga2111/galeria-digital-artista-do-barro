import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ChevronLeft, MapPin, BookOpen, AlertCircle, MessageCircle, Pencil } from 'lucide-react'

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

export default function ArtworkDetail() {
  const { id } = useParams()
  const [artwork, setArtwork] = useState<Artwork | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(`/api/artworks/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then(setArtwork)
      .catch(() => setError(true))
  }, [id])

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-molda-50">
        <div className="text-center animate-fade-in px-5">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-molda-100 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-molda-300" strokeWidth={1.5} />
          </div>
          <p className="text-molda-700 font-medium mb-1">Obra nao encontrada</p>
          <p className="text-molda-400 text-sm mb-6">Essa peca pode ter sido removida</p>
          <Link
            to="/"
            className="inline-block text-molda-600 border border-molda-300 px-5 py-2 rounded-full text-sm hover:bg-molda-100 transition-colors"
          >
            Voltar ao inicio
          </Link>
        </div>
      </div>
    )
  }

  if (!artwork) {
    return (
      <div className="min-h-screen bg-white">
        <div className="w-full h-[55vh] bg-molda-100 animate-pulse-soft" />
        <div className="px-5 py-6 space-y-3">
          <div className="h-7 bg-molda-100 rounded-full w-2/3 animate-pulse-soft" />
          <div className="h-4 bg-molda-100 rounded-full w-1/3 animate-pulse-soft" />
          <div className="h-4 bg-molda-100 rounded-full w-full mt-6 animate-pulse-soft" />
          <div className="h-4 bg-molda-100 rounded-full w-5/6 animate-pulse-soft" />
        </div>
      </div>
    )
  }

  const whatsappUrl = `https://wa.me/${artwork.whatsapp_number}?text=${encodeURIComponent(`Ola, tenho interesse na obra ${artwork.title}`)}`

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Image with overlay nav */}
      <div className="relative animate-fade-in">
        <img
          src={artwork.image_url}
          alt={artwork.title}
          className="w-full h-[55vh] object-cover bg-molda-100"
          onError={(e) => {
            const img = e.currentTarget
            img.onerror = null
            img.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><rect fill="%23e8ddd3" width="600" height="600"/><text x="300" y="280" text-anchor="middle" font-family="sans-serif" font-size="72" fill="%23b8a089">MOLDA</text><text x="300" y="330" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23b8a089">sem imagem</text></svg>')
          }}
        />
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4">
          <Link
            to="/obras"
            className="w-10 h-10 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-white" strokeWidth={2} />
          </Link>
          <Link
            to={`/artwork/${id}/edit`}
            className="w-10 h-10 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center"
          >
            <Pencil className="w-4 h-4 text-white" strokeWidth={2} />
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* Content */}
      <div className="flex-1 px-5 pb-20 -mt-4 relative z-10 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-molda-900 leading-tight">
          {artwork.title}
        </h1>

        {artwork.category && (
          <span className="inline-block mt-2 text-sm text-molda-500 font-medium">
            {artwork.category}
          </span>
        )}

        {artwork.location && (
          <p className="text-sm text-molda-400 mt-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" strokeWidth={2} />
            {artwork.location}
          </p>
        )}

        {/* Story section */}
        {artwork.description && (
          <div className="mt-6 bg-molda-50 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-5 h-5 text-molda-500" strokeWidth={1.5} />
              <h2 className="font-display font-semibold text-molda-900">Historia da obra</h2>
            </div>
            <p className="text-molda-600 text-[15px] leading-relaxed">
              {artwork.description}
            </p>
          </div>
        )}

        {/* Artist */}
        <div className="mt-5 flex items-center gap-3 py-4 border-t border-molda-100">
          <div className="w-10 h-10 rounded-full bg-molda-200 flex items-center justify-center text-molda-600 font-semibold text-sm">
            {artwork.artist_name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-medium text-molda-900">{artwork.artist_name}</p>
            <p className="text-xs text-molda-400">Artesao</p>
          </div>
        </div>
      </div>

      {/* WhatsApp CTA */}
      <div className="fixed bottom-0 left-0 right-0 px-5 py-4 bg-white/90 backdrop-blur-sm border-t border-molda-100 z-50">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-green-600/20"
        >
          <MessageCircle className="w-5 h-5" strokeWidth={2} />
          Tenho interesse
        </a>
      </div>
    </div>
  )
}
