import { useEffect, useRef } from 'react'
import { socials } from '../data'
import { revealStagger } from '../lib/motion'
import SectionHeading from './SectionHeading'

/** Scene 06 — the only contact section. No form, no duplicates: direct links. */
export default function Contact() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => revealStagger(rootRef.current!, '.contact-link'), [])

  const links = [
    { label: 'Email', value: socials.email, href: `mailto:${socials.email}` },
    { label: 'WhatsApp', value: '+20 101 607 4277', href: socials.whatsapp },
    { label: 'LinkedIn', value: 'linkedin.com/in/ma252002', href: socials.linkedin },
    { label: 'GitHub', value: 'github.com/Mahmud-O', href: socials.github },
    { label: 'Facebook', value: 'facebook.com/mahmoud.osama.550367', href: socials.facebook },
  ]

  return (
    <section id="contact" ref={rootRef} className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          scene="Scene 06 · Contact — Final scene"
          title="Let’s build yours."
          sub="Have a project in mind? Message me directly — no forms, no waiting rooms. Tell me what you need and I’ll reply with a plan."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="contact-link group flex min-h-16 items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0d0d0d] px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#dc2626]/60 hover:bg-[#dc2626]/10 hover:shadow-[0_15px_40px_rgba(220,38,38,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef4444]"
            >
              <span>
                <span className="block font-mono text-[11px] tracking-[0.25em] text-zinc-500 uppercase">
                  {link.label}
                </span>
                <span className="mt-1 block text-sm font-semibold break-all text-white sm:text-base">
                  {link.value}
                </span>
              </span>
              <span aria-hidden="true" className="text-lg text-zinc-500 transition group-hover:text-white">
                ↗
              </span>
            </a>
          ))}
          <a
            href={socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link flex min-h-16 items-center justify-center gap-2 rounded-2xl bg-[#dc2626] px-5 py-4 text-base font-bold text-white transition-all duration-300 hover:scale-[1.03] hover:bg-[#ef4444] hover:shadow-[0_15px_40px_rgba(220,38,38,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef4444] sm:col-span-2 lg:col-span-1"
          >
            <span aria-hidden="true">▶</span> Start the project
          </a>
        </div>
      </div>
    </section>
  )
}
