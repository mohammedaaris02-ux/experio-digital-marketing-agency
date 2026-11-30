import React, { useEffect, useRef, useState } from 'react'

export default function ContactCTASection() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (e) => {
      setPrefersReducedMotion(e.matches)
      if (e.matches) setIsVisible(true)
    }
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [prefersReducedMotion])

  const handleGetInTouch = () => {
    window.location.hash = '#contact'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative w-full py-20 sm:py-24 lg:py-28 overflow-hidden text-[#111111]"
      style={{ backgroundColor: '#FFC300' }}
    >
      <div className="content-container text-center">
        <div
          className={`max-w-3xl mx-auto flex flex-col items-center transition-all duration-700 ease-out ${
            isVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Small Label */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/10 border border-black/15 shadow-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-[#111111]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#111111] font-heading">
              LET'S CONNECT
            </span>
          </div>

          {/* Main Heading */}
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-tight leading-[1.18] mb-4"
          >
            Ready to Take Your Business to the Next Level?
          </h2>

          {/* Description */}
          <p className="text-base sm:text-lg text-[#222222] leading-relaxed font-sans max-w-2xl mx-auto mb-8">
            Have a project in mind or looking for the right digital partner? Let's discuss your goals and find the right solution for your business.
          </p>

          {/* CTA Button */}
          <button
            type="button"
            onClick={handleGetInTouch}
            className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#111111] hover:bg-black text-white font-heading font-bold text-base tracking-wide shadow-xl hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#111111] focus:ring-offset-2 focus:ring-offset-[#FFC300]"
          >
            <span>Get In Touch</span>
            <svg
              className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
