import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function Checkout() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => navigate('/success'), 1500)
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="pt-32 px-4 max-w-lg mx-auto">
        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
          <h1 className="text-3xl font-bold mb-8">Secure your Lumina</h1>
          <form onSubmit={handleCheckout} className="space-y-4">
            <input type="text" placeholder="Full Name" required className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white" />
            <input type="email" placeholder="Email Address" required className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white" />
            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg mt-4">
              {loading ? 'Processing...' : 'Pay ₹4,999 (Demo)'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
