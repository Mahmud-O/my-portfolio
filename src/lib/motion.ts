import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// NOTE: this site deliberately has NO prefers-reduced-motion gates.
// The owner asked for movement on every device, like the old portfolio,
// which animates regardless of the OS setting. The intro keeps its 4.5s
// failsafe so it can never trap the visitor.

/** Fade/slide a set of elements in as they enter the viewport. */
export function revealOnScroll(
  scope: HTMLElement,
  selector: string,
  vars: gsap.TweenVars = {},
): () => void {
  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
      gsap.from(el, {
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
        ...vars,
      })
    })
  }, scope)
  return () => ctx.revert()
}

/** Staggered batch entrance: elements in the group rise in one after another. */
export function revealStagger(
  scope: HTMLElement,
  selector: string,
  vars: gsap.TweenVars = {},
): () => void {
  const ctx = gsap.context(() => {
    ScrollTrigger.batch(selector, {
      start: 'top 90%',
      once: true,
      onEnter: (els) => {
        gsap.from(els, {
          y: 44,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.09,
          ...vars,
        })
      },
    })
  }, scope)
  return () => ctx.revert()
}

/** Scrub a tween to the page scroll, used for parallax and the timeline line. */
export function scrubTween(
  target: gsap.TweenTarget,
  vars: gsap.TweenVars,
  trigger: string | HTMLElement,
  start = 'top bottom',
  end = 'bottom top',
): gsap.core.Tween {
  return gsap.to(target, {
    ...vars,
    ease: 'none',
    scrollTrigger: { trigger, start, end, scrub: true },
  })
}
