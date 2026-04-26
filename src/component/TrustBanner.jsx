// TrustBanner.jsx
const points = [
  { icon: '🔒', title: 'Secure & Safe Travel', desc: 'We follow strict vehicle safety standards. All cars undergo daily inspection before every trip.' },
  { icon: '📞', title: 'Well-Trained Chauffeurs', desc: 'Every driver is trained, polite, and professional. Reach us at any time for immediate assistance.' },
  { icon: '💻', title: 'Reserve Online, Instantly', desc: 'Book in just a few steps. Instant confirmation via SMS and WhatsApp. No hidden charges.' },
]

export function TrustBanner() {
  return (
    <section className="bg-gradient-to-r from-gold-dark to-gold py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        <div>
          <h2 className="font-playfair text-4xl lg:text-5xl font-black text-navy leading-tight mb-5">
            Renting a Car Has Never Been This Easy
          </h2>
          <p className="text-navy/65 text-base leading-relaxed mb-9">
            From instant online booking to doorstep pickup — Pooja Travel makes every journey seamless,
            comfortable, and affordable. Trust built over 18 years of dedicated service.
          </p>
          <button className="bg-navy text-gold font-bold text-xs tracking-widest uppercase px-10 py-4
            hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-navy/40 transition-all duration-300 shadow-lg shadow-navy/25">
            Get a Free Quote
          </button>
        </div>

        <div className="space-y-4">
          {points.map(p => (
            <div key={p.title} className="flex gap-5 bg-white/20 border border-white/25 rounded-md p-5 items-start">
              <span className="text-2xl flex-shrink-0 mt-0.5">{p.icon}</span>
              <div>
                <div className="font-bold text-navy text-base mb-1">{p.title}</div>
                <div className="text-navy/65 text-sm leading-relaxed">{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustBanner