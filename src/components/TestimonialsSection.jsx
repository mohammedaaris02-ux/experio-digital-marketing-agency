import React, { useState, useEffect, useRef, useCallback } from 'react'
import TestimonialCard from './TestimonialCard'

const TESTIMONIALS_DATA = [
  {
    id: 1,
    name: 'Elena Rostova',
    role: 'VP of Growth',
    company: 'AeroFin Global',
    initials: 'ER',
    tag: 'Fintech & SaaS Transformation',
    quote:
      'Experio completely transformed our digital customer acquisition funnel. Their performance marketing strategies and modern redesign drove an immediate +240% increase in qualified pipeline while cutting our blended CAC by nearly a third.',
    impactMetric: '+240% Pipeline Velocity',
    rating: 5,
    accentColor: '#2563EB',
  },
  {
    id: 2,
    name: 'Marcus Vance',
    role: 'Head of Product',
    company: 'Synthetix Cloud',
    initials: 'MV',
    tag: 'AI Platform & WebGL Architecture',
    quote:
      'The team at Experio doesn’t just build websites; they craft immersive digital ecosystems. Their 3D design polish, interactive WebGL components, and ultra-fast Next.js architecture delivered a 99/100 Lighthouse score from day one.',
    impactMetric: '99/100 Performance Score',
    rating: 5,
    accentColor: '#06B6D4',
  },
  {
    id: 3,
    name: 'Sophia Laurent',
    role: 'Creative Director',
    company: 'Maison Aura Paris',
    initials: 'SL',
    tag: 'Luxury E-Commerce & 3D Visualizer',
    quote:
      'Partnering with Experio elevated our luxury fragrance flagship into an international sensorial experience. The editorial storytelling, micro-interactions, and frictionless checkout flow drove an immediate +185% boost in average order value.',
    impactMetric: '+185% Avg Order Value',
    rating: 5,
    accentColor: '#EC4899',
  },
  {
    id: 4,
    name: 'David Chen',
    role: 'Chief Marketing Officer',
    company: 'PulseMetrics BI',
    initials: 'DC',
    tag: 'Growth Analytics & Attribution Hub',
    quote:
      'From multi-touch attribution to autonomous agentic workflows, Experio provided the exact technical rigor and creative flair our enterprise needed. Their team operated as a true extension of our executive leadership.',
    impactMetric: '4.62x Blended ROAS',
    rating: 5,
    accentColor: '#F97316',
  },
]

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState('right')
  const [isPaused, setIsPaused] = useState(false)
  const sectionRef = useRef(null)
  const [isInView, setIsInView] = useState(false)

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (e) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  // Intersection observer for section visibility & autoplay pause
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleNext = useCallback(() => {
    setDirection('right')
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length)
  }, [])

  const handlePrev = useCallback(() => {
    setDirection('left')
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1))
  }, [])

  const goToSlide = (idx) => {
    if (idx === currentIndex) return
    setDirection(idx > currentIndex ? 'right' : 'left')
    setCurrentIndex(idx)
  }

  // Autoplay functionality (pauses when user hovers or when section is not in view)
  useEffect(() => {
    if (isPaused || !isInView || prefersReducedMotion) return

    const timer = setInterval(() => {
      handleNext()
    }, 6500)

    return () => clearInterval(timer)
  }, [isPaused, isInView, prefersReducedMotion, handleNext])

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      className="relative w-full py-24 sm:py-32 lg:py-36 overflow-hidden transition-colors"
      style={{
        background: 'linear-gradient(135deg, #FFF1E8 0%, #F3E8FF 50%, #E0F2FE 100%)',
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Ambient Pastel Lighting Glows & Waves */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-20 right-10 w-[30rem] h-[30rem] rounded-full bg-pink-400/15 blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-[32rem] h-[32rem] rounded-full bg-purple-400/15 blur-3xl" />
        <div className="absolute -bottom-20 right-1/4 w-[28rem] h-[28rem] rounded-full bg-cyan-400/15 blur-3xl" />

        {/* Decorative Wave Outlines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-40"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1440 900"
        >
          <path
            d="M -50 150 C 280 80, 620 240, 1020 120 C 1240 60, 1380 180, 1500 140"
            fill="none"
            stroke="url(#testimonial-wave-gradient)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          <path
            d="M -50 680 C 350 780, 780 540, 1180 720 C 1350 790, 1440 660, 1520 700"
            fill="none"
            stroke="url(#testimonial-wave-gradient)"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="testimonial-wave-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F97316" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="content-container">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-purple-200/80 backdrop-blur-md mb-4 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-purple-600 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-purple-900 font-heading">
              CLIENT STORIES
            </span>
          </div>

          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-slate-900 tracking-tight leading-[1.15] mb-4"
          >
            Real Experiences.{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600">
              Meaningful Digital Growth.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans">
            Discover how our creative solutions help businesses build better digital experiences.
          </p>
        </div>

        {/* Interactive Carousel Card Showcase */}
        <div className="relative max-w-4xl mx-auto">
          {/* Active Testimonial Card */}
          <div key={currentIndex} className="w-full">
            <TestimonialCard
              testimonial={TESTIMONIALS_DATA[currentIndex]}
              direction={direction}
            />
          </div>

          {/* Navigation Controls Bar */}
          <div className="flex items-center justify-between mt-8 sm:mt-10 px-2 sm:px-6">
            {/* Slide Index Indicator */}
            <div className="text-sm font-mono font-bold text-slate-600 tracking-wider">
              <span className="text-purple-600 text-base">0{currentIndex + 1}</span>
              <span className="mx-1 text-slate-400">/</span>
              <span>0{TESTIMONIALS_DATA.length}</span>
            </div>

            {/* Clickable Pagination Dots */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial pagination">
              {TESTIMONIALS_DATA.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  className={`transition-all duration-300 rounded-full ${
                    idx === currentIndex
                      ? 'w-8 h-2.5 bg-gradient-to-r from-blue-600 to-purple-600 shadow-sm'
                      : 'w-2.5 h-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                  aria-selected={idx === currentIndex}
                  role="tab"
                />
              ))}
            </div>

            {/* Left and Right Navigation Buttons */}
            <div className="flex items-center gap-3">
              {/* Previous Button (Moves Left) */}
              <button
                type="button"
                onClick={handlePrev}
                className="w-11 h-11 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-purple-600 border border-slate-200/90 shadow-[0_4px_14px_rgba(15,23,42,0.06)] hover:shadow-[0_6px_20px_rgba(124,58,237,0.18)] flex items-center justify-center transition-all duration-300 hover:-translate-x-0.5 active:translate-x-0 focus:outline-none focus:ring-2 focus:ring-purple-400"
                aria-label="Previous testimonial"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Next Button (Moves Right) */}
              <button
                type="button"
                onClick={handleNext}
                className="w-11 h-11 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_4px_16px_rgba(37,99,235,0.25)] hover:shadow-[0_8px_25px_rgba(124,58,237,0.35)] flex items-center justify-center transition-all duration-300 hover:translate-x-0.5 active:translate-x-0 focus:outline-none focus:ring-2 focus:ring-purple-400 hover:brightness-105"
                aria-label="Next testimonial"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
