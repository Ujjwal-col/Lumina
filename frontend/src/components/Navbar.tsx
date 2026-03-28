import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-wider">LUMINA</Link>
        <Link to="/checkout" className="px-5 py-2 bg-white text-slate-950 text-sm font-bold rounded-full hover:bg-slate-200">
          Pre-Order
        </Link>
      </div>
    </nav>
  )
}
