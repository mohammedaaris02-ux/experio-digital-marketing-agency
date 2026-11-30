import React, { useEffect, useRef, useState } from 'react'

export default function HowWeWorkSection() {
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

  const steps = [
    {
      number: '1',
      title: 'Discover',
      description: 'We learn your business, audience and goals.',
    },
    {
      number: '2',
      title: 'Strategize',
      description: 'We build a roadmap tied to your growth targets.',
    },
    {
      number: '3',
      title: 'Build & Launch',
      description: 'Our team brings it to life with full-stack quality.',
    },
    {
      number: '4',
      title: 'Grow',
      description: 'We measure, optimize and scale what works.',
    },
  ]

  return (
    <section
      id="how-we-work"
      ref={sectionRef}
      aria-labelledby="how-we-work-heading"
      className="relative w-full py-20 sm:py-28 lg:py-32 overflow-hidden"
      style={{ backgroundColor: '#FFFDF2' }}
    >
      <div className="content-container">
        {/* Left-Aligned Header (Exact match to reference image) */}
        <div
          className={`max-w-2xl mb-16 sm:mb-20 lg:mb-24 transition-all duration-700 ease-out ${
            isVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Small Uppercase Label */}
          <div className="text-xs sm:text-sm font-bold tracking-widest text-[#64748B] uppercase font-mono mb-3">
            HOW WE WORK
          </div>

          {/* Main Heading */}
          <h2
            id="how-we-work-heading"
            className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold font-heading text-[#111827] tracking-tight leading-[1.2] mb-3"
          >
            From first call to measurable growth.
          </h2>

          {/* Description */}
          <p className="text-base sm:text-lg text-[#64748B] leading-relaxed font-sans">
            A proven, transparent process designed to minimize friction and maximize velocity.
          </p>
        </div>

        {/* Desktop & Tablet Timeline (Horizontal) */}
        <div className="hidden md:block relative">
          {/* Horizontal Dashed Connecting Line behind the numbered circles */}
          <div className="absolute top-6 left-[12.5%] right-[12.5%] h-0.5 border-t-2 border-dashed border-[#1F2937] z-0 pointer-events-none" />

          {/* 4 Steps Row */}
          <div className="grid grid-cols-4 gap-6 relative z-10">
            {steps.map((step, index) => {
              const delay = prefersReducedMotion ? 0 : (index + 1) * 150
              return (
                <div
                  key={step.number}
                  className={`flex flex-col items-center text-center transition-all duration-700 ease-out`}
                  style={{
                    transitionDelay: `${delay}ms`,
                    opacity: isVisible || prefersReducedMotion ? 1 : 0,
                    transform: isVisible || prefersReducedMotion ? 'translateY(0)' : 'translateY(24px)',
                  }}
                >
                  {/* Number Circle Marker with Solid Dark Border & Offset Shadow */}
                  <div className="relative mb-5 group cursor-default">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center font-heading font-black text-lg text-[#111827] transition-transform duration-300 group-hover:-translate-y-1"
                      style={{
                        backgroundColor: '#FFC400',
                        border: '2.5px solid #111827',
                        boxShadow: '3px 3px 0px #111827',
                      }}
                    >
                      {step.number}
                    </div>
                  </div>

                  {/* Step Title */}
                  <h3 className="text-lg sm:text-xl font-bold font-heading text-[#111827] mb-2 leading-snug">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-sans max-w-[210px]">
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mobile Timeline (Vertical Process Layout with connecting line) */}
        <div className="block md:hidden relative pl-6">
          {/* Vertical Dashed Connecting Line */}
          <div className="absolute top-6 bottom-10 left-[41px] w-0.5 border-l-2 border-dashed border-[#1F2937] z-0 pointer-events-none" />

          <div className="flex flex-col space-y-9 relative z-10">
            {steps.map((step, index) => {
              const delay = prefersReducedMotion ? 0 : (index + 1) * 120
              return (
                <div
                  key={step.number}
                  className="flex items-start gap-5 transition-all duration-700 ease-out"
                  style={{
                    transitionDelay: `${delay}ms`,
                    opacity: isVisible || prefersReducedMotion ? 1 : 0,
                    transform: isVisible || prefersReducedMotion ? 'translateY(0)' : 'translateY(18px)',
                  }}
                >
                  {/* Number Circle Marker */}
                  <div
                    className="w-11 h-11 flex-shrink-0 rounded-full flex items-center justify-center font-heading font-black text-base text-[#111827]"
                    style={{
                      backgroundColor: '#FFC400',
                      border: '2.5px solid #111827',
                      boxShadow: '2.5px 2.5px 0px #111827',
                    }}
                  >
                    {step.number}
                  </div>

                  {/* Text Content */}
                  <div className="pt-1 pr-2">
                    <h3 className="text-lg font-bold font-heading text-[#111827] mb-1 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#64748B] leading-relaxed font-sans">
                      {step.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
