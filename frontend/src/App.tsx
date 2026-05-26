import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Obras from './pages/Obras'
import ArtworkDetail from './pages/ArtworkDetail'
import Admin from './pages/Admin'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/obras" element={<Obras />} />
      <Route path="/artwork/:id" element={<ArtworkDetail />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  )
}
