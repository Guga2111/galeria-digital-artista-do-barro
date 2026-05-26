import { NavLink } from 'react-router-dom'
import { Home, Archive, Plus } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Inicio', icon: Home },
  { to: '/obras', label: 'Obras', icon: Archive },
  { to: '/admin', label: 'Admin', icon: Plus },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-molda-100 z-50">
      <div className="max-w-lg mx-auto flex justify-around items-center h-16">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 text-xs font-medium transition-colors ${
                isActive ? 'text-molda-500' : 'text-molda-300 hover:text-molda-400'
              }`
            }
          >
            <item.icon className="w-6 h-6" strokeWidth={1.5} />
            {item.label}
          </NavLink>
        ))}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  )
}
