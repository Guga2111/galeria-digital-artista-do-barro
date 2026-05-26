import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

interface Artwork {
  id: number
  title: string
  description: string | null
  artist_name: string
  image_url: string
  whatsapp_number: string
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
      <div className="min-h-screen flex items-center justify-center bg-clay-50">
        <div className="text-center animate-fade-in">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-clay-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-clay-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <p className="text-clay-600 mb-1 font-medium">Obra não encontrada</p>
          <p className="text-clay-400 text-sm mb-6">Essa peça pode ter sido removida</p>
          <Link
            to="/"
            className="inline-block text-clay-600 border border-clay-300 px-5 py-2 rounded-full text-sm hover:bg-clay-100 transition-colors"
          >
            Voltar à galeria
          </Link>
        </div>
      </div>
    )
  }

  if (!artwork) {
    return (
      <div className="min-h-screen bg-white flex flex-col animate-pulse-soft">
        <div className="w-full h-[55vh] bg-clay-100" />
        <div className="px-5 py-6 space-y-3">
          <div className="h-7 bg-clay-100 rounded-full w-2/3" />
          <div className="h-4 bg-clay-100 rounded-full w-1/3" />
          <div className="h-4 bg-clay-100 rounded-full w-full mt-4" />
          <div className="h-4 bg-clay-100 rounded-full w-5/6" />
        </div>
      </div>
    )
  }

  const whatsappUrl = `https://wa.me/${artwork.whatsapp_number}?text=${encodeURIComponent(`Olá, tenho interesse na obra ${artwork.title}`)}`

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Back button overlay */}
      <Link
        to="/"
        className="absolute top-4 left-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-colors"
      >
        <svg className="w-5 h-5 text-clay-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </Link>

      {/* Image */}
      <div className="relative animate-fade-in">
        <img
          src={artwork.image_url}
          alt={artwork.title}
          className="w-full max-h-[55vh] object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* Details */}
      <div className="flex-1 px-5 py-4 animate-fade-in" style={{ animationDelay: '100ms' }}>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-clay-900 leading-tight">
          {artwork.title}
        </h1>
        <p className="text-sm text-clay-400 mt-2 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-clay-300 inline-block" />
          {artwork.artist_name}
        </p>
        {artwork.description && (
          <p className="text-clay-600 mt-5 leading-relaxed text-[15px]">
            {artwork.description}
          </p>
        )}
      </div>

      {/* WhatsApp CTA */}
      <div className="sticky bottom-0 px-5 py-4 bg-white/90 backdrop-blur-sm border-t border-clay-100">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-green-600/20"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Tenho interesse
        </a>
      </div>
    </div>
  )
}
