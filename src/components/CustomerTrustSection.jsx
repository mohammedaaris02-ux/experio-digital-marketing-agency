import React, { useEffect, useRef, useState } from 'react'

export default function CustomerTrustSection() {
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

  const trustBlocks = [
    {
      number: '01',
      title: 'Transparent Communication',
      description: 'We keep you informed at every stage, with clear updates and honest communication.',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
    },
    {
      number: '02',
      title: 'Strategy-Driven Approach',
      description: 'Every project starts with understanding your business goals and choosing the right direction.',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      number: '03',
      title: 'Quality-First Delivery',
      description: 'We focus on thoughtful design, reliable development and a smooth user experience.',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      number: '04',
      title: 'Long-Term Growth',
      description: 'We build digital solutions with your future business growth in mind.',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
  ]

  return (
    <section
      id="customer-trust"
      ref={sectionRef}
      aria-labelledby="trust-heading"
      className="relative w-full py-24 sm:py-32 lg:py-36 overflow-hidden text-white"
      style={{ backgroundColor: '#000000' }}
    >
      <div className="content-container">
        {/* Section Header */}
        <div
          className={`max-w-3xl mb-16 sm:mb-20 transition-all duration-700 ease-out ${
            isVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Small Label Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FFC300]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFC300] font-heading">
              WHY CHOOSE EXPERIO
            </span>
          </div>

          {/* Main Heading */}
          <h2
            id="trust-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-[1.16] mb-5"
          >
            Your Business Deserves a Digital Partner You Can Trust.
          </h2>

          {/* Supporting Description */}
          <p className="text-base sm:text-lg text-[#D1D5DB] leading-relaxed font-sans max-w-2xl">
            We believe great digital experiences start with clear communication, thoughtful strategy and a commitment to quality. Our goal is to help businesses build a stronger digital presence with solutions designed around their needs.
          </p>
        </div>

        {/* 4 Trust Content Blocks (Desktop: 4 cols, Tablet: 2 cols, Mobile: 1 col) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-stretch">
          {trustBlocks.map((block, index) => {
            const delay = prefersReducedMotion ? 0 : (index + 1) * 120
            return (
              <div
                key={block.number}
                className="group relative rounded-2xl bg-[#0D0D0D] border border-white/10 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#FFC300]/40 hover:shadow-[0_12px_28px_rgba(255,195,0,0.06)] h-full"
                style={{
                  transitionDelay: `${delay}ms`,
                  opacity: isVisible || prefersReducedMotion ? 1 : 0,
                  transform: isVisible || prefersReducedMotion ? 'translateY(0)' : 'translateY(24px)',
                }}
              >
                <div>
                  {/* Top Bar: Yellow Accent Icon & Step Number */}
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FFC300] transition-colors group-hover:bg-[#FFC300]/10 group-hover:border-[#FFC300]/30">
                      {block.icon}
                    </div>
                    <span className="text-xs font-mono font-bold tracking-widest text-[#FFC300]/80">
                      {block.number}
                    </span>
                  </div>

                  {/* Block Title */}
                  <h3 className="text-lg sm:text-xl font-bold font-heading text-white group-hover:text-[#FFC300] transition-colors leading-snug mb-3">
                    {block.title}
                  </h3>

                  {/* Block Description */}
                  <p className="text-sm text-[#D1D5DB] leading-relaxed font-sans">
                    {block.description}
                  </p>
                </div>

                {/* Minimal Subtle Decorative Accent Line */}
                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                  <div className="h-0.5 w-8 bg-[#FFC300]/30 group-hover:w-14 group-hover:bg-[#FFC300] transition-all duration-300 rounded-full" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-white/40 group-hover:text-[#FFC300]/80 transition-colors">
                    Commitment
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
