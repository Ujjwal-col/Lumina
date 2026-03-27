import Link from 'next/link';

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center pt-40 pb-20 px-4">
      <div className="max-w-4xl mx-auto relative">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Meet Lumina. <br />
          {/* We updated the class below to bg-linear-to-r */}
          <span className="bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-emerald-400">
            Your AI Desk Familiar.
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
          Powered by an advanced cloud intelligence architecture, Lumina talks, remembers, and acts as your ultimate desktop companion.
        </p>
        <Link href="/checkout" className="px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-slate-200 transition-all">
          Pre-Order Beta Batch - ₹4,999
        </Link>
      </div>
    </section>
  );
}