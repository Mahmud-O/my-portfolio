import { SOCIAL_LINKS } from '@/lib/constants'

// "Why hire me" — outcomes only, all supported by the Services / Experience copy.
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

// Contact CTA band, directly before the Footer — all 5 confirmed channels only.
export function CtaBand() {
  return (
    <section aria-label="Get in touch" className="relative w-full bg-[#0d0d0d] py-16 sm:py-20 px-5 border-t border-white/5 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-[clamp(1.75rem,7vw,3rem)] font-black uppercase tracking-tight text-white leading-tight">
          Have a project in mind?
        </h2>
        <p className="text-slate-400 text-base md:text-lg mt-4 mb-8 max-w-2xl mx-auto">
          Available for freelance &amp; full-time work. Tell me what you want to build — let&rsquo;s make it fast, beautiful and built to convert.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <a href="#contact" className="btn-primary min-h-12 justify-center px-8 text-base w-full sm:w-auto">
            Start Your Project
          </a>
          <a href="mailto:mahmoud4h5@gmail.com" className="btn-secondary min-h-12 justify-center px-8 text-base w-full sm:w-auto">
            mahmoud4h5@gmail.com
          </a>
        </div>
        {/* 5 confirmed contact buttons, 48px tap targets */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noreferrer"
              aria-label={link.name}
              title={link.name}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white transition-all duration-300 hover:bg-[#dc2626] hover:border-[#dc2626] hover:shadow-[0_0_20px_rgba(220,38,38,0.4)]"
            >
              <link.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
