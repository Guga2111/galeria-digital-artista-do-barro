import { Routes, Route } from 'react-router-dom'
import Gallery from './pages/Gallery'
import ArtworkDetail from './pages/ArtworkDetail'
import Admin from './pages/Admin'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Gallery />} />
      <Route path="/artwork/:id" element={<ArtworkDetail />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  )
}
