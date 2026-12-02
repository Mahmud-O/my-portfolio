// "Why hire me" — outcomes only, all supported by the Services / Experience copy.
// NOTE: the old CtaBand contact section was removed — ContactSection is the
// single contact section on the page. This file keeps only WhyHireMe.
const OUTCOMES = [
  {
    title: 'Fast by default',
    text: 'Optimised images, lazy loading and clean code — so your site loads fast and ranks better on Google.',
  },
  {
    title: 'One developer, end to end',
    text: 'Database, API and UI from a single MERN developer. No handover gaps, no lost context.',
  },
  {
    title: 'Responsive on every screen',
    text: 'Mobile-first layouts that work beautifully on phones, tablets and desktops — where most of your visitors are.',
  },
]

export function WhyHireMe() {
  return (
    <section aria-label="Why hire Mahmoud" className="relative w-full bg-black py-16 sm:py-20 px-5 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[clamp(1.75rem,6vw,2.75rem)] font-black uppercase tracking-tight text-white text-center">
          What you get
        </h2>
        <p className="text-slate-400 text-base md:text-lg text-center mt-3 mb-10 max-w-2xl mx-auto">
          Not just a website — a fast, reliable product that works for your business.
        </p>
        {/* Single column on mobile, three columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {OUTCOMES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-[#111111]/80 p-6 flex flex-col gap-2"
            >
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="text-slate-400 text-base leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
