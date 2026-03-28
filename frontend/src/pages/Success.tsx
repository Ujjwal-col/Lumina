import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function Success() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-emerald-400">✓ You're on the list!</h1>
        <p className="text-slate-400 max-w-md mb-8">
          Thank you for supporting Lumina. We'll email you when the first batch ships.
        </p>
        <Link to="/" className="px-8 py-3 bg-slate-800 rounded-full font-medium">Return Home</Link>
      </div>
    </div>
  )
}
