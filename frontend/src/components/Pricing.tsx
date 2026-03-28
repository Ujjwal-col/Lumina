import { Link } from 'react-router-dom'

export default function Pricing() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12">Join the Founders Batch</h2>
        <div className="max-w-md mx-auto bg-slate-900 rounded-3xl p-8 border border-blue-500/30">
          <div className="text-5xl font-extrabold mb-2">₹4,999</div>
          <p className="text-slate-400 mb-8">One-time hardware cost.</p>
          <Link to="/checkout" className="block w-full py-4 bg-white text-slate-950 font-bold rounded-xl hover:bg-slate-200">
            Reserve Yours Now
          </Link>
        </div>
      </div>
    </section>
  )
}
