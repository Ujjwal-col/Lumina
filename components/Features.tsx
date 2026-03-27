export default function Features() {
  const features = [
    { title: "Personalized Learning System", desc: "Acting as your physical tutor, Lumina tracks your habits and quizzes you on your syllabus.", icon: "🧠" },
    { title: "Zero-Latency Cloud Brain", desc: "Real-time voice conversations powered by advanced LLMs on a lightweight Wi-Fi architecture.", icon: "⚡" },
    { title: "Spiritual Avatar Mode", desc: "Access philosophical texts for daily wisdom and mental clarity.", icon: "✨" },
    { title: "Dynamic Expressions", desc: "Lumina's screen reacts natively to your tone of voice and conversation context.", icon: "👀" }
  ];

  return (
    <section className="py-24 px-4 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">Hardware meets Cloud Intelligence.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <div key={i} className="p-8 rounded-2xl bg-slate-950/50 border border-slate-800">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}