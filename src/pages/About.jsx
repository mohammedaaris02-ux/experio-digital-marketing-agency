import React, { useEffect, useRef, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import QuoteModal from '../components/QuoteModal'

export default function About() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false)
  const [heroVisible, setHeroVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [storyVisible, setStoryVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [visionMissionVisible, setVisionMissionVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [shortcutVisible, setShortcutVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const heroRef = useRef(null)
  const storyRef = useRef(null)
  const visionMissionRef = useRef(null)
  const shortcutRef = useRef(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (e) => {
      setPrefersReducedMotion(e.matches)
      if (e.matches) {
        setHeroVisible(true)
        setStoryVisible(true)
        setVisionMissionVisible(true)
        setShortcutVisible(true)
      }
    }
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeroVisible(true)
          heroObserver.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    const storyObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStoryVisible(true)
          storyObserver.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    const visionMissionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisionMissionVisible(true)
          visionMissionObserver.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    const shortcutObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShortcutVisible(true)
          shortcutObserver.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (heroRef.current) heroObserver.observe(heroRef.current)
    if (storyRef.current) storyObserver.observe(storyRef.current)
    if (visionMissionRef.current) visionMissionObserver.observe(visionMissionRef.current)
    if (shortcutRef.current) shortcutObserver.observe(shortcutRef.current)

    return () => {
      heroObserver.disconnect()
      storyObserver.disconnect()
      visionMissionObserver.disconnect()
      shortcutObserver.disconnect()
    }
  }, [prefersReducedMotion])

  const handleExploreServices = () => {
    window.location.hash = '#/services'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const infoBlocks = [
    {
      id: 'purpose',
      title: 'OUR PURPOSE',
      text: 'To help businesses strengthen their digital presence through thoughtful and effective solutions.',
      accentColor: '#2563EB',
      borderColor: 'border-blue-100/90 hover:border-blue-300',
      tagBg: 'bg-blue-50 text-blue-600',
      icon: (
        <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      id: 'philosophy',
      title: 'OUR PHILOSOPHY',
      text: 'To combine creativity, strategy and technology while keeping business goals at the center.',
      accentColor: '#7C3AED',
      borderColor: 'border-purple-100/90 hover:border-purple-300',
      tagBg: 'bg-purple-50 text-purple-600',
      icon: (
        <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      id: 'commitment',
      title: 'OUR COMMITMENT',
      text: 'To focus on clear communication, quality execution and continuous improvement.',
      accentColor: '#0D9488',
      borderColor: 'border-teal-100/90 hover:border-teal-300',
      tagBg: 'bg-teal-50 text-teal-600',
      icon: (
        <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
  ]

  return (
    <div className="relative min-h-screen text-slate-900 overflow-x-clip bg-[#FFFFFF]">
      {/* Reused Floating Liquid Glass Header with Active Underline for About */}
      <Header onOpenQuote={() => setIsQuoteModalOpen(true)} activePage="about" />

      <main id="main-content">
        {/* ====================================================================
            SECTION 1 — ABOUT US HERO
            Pure white background (#FFFFFF), center-aligned content, elegant typography
            ==================================================================== */}
        <section
          id="about-hero"
          ref={heroRef}
          aria-labelledby="about-hero-heading"
          className="relative w-full pt-36 sm:pt-44 lg:pt-48 pb-20 sm:pb-28 lg:pb-32 overflow-hidden text-center"
          style={{ backgroundColor: '#FFFFFF' }}
        >
          <div className="content-container">
            <div
              className={`max-w-4xl mx-auto flex flex-col items-center transition-all duration-700 ease-out ${
                heroVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Small Label Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 shadow-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] font-heading">
                  ABOUT EXPERIO
                </span>
              </div>

              {/* Main Heading */}
              <h1
                id="about-hero-heading"
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-[#0F172A] tracking-tight leading-[1.14] mb-6 max-w-3xl"
              >
                We Turn Ideas Into Meaningful{' '}
                <span className="text-[#2563EB]">Digital Experiences.</span>
              </h1>

              {/* Supporting Description */}
              <p
                className={`text-base sm:text-lg lg:text-xl text-[#64748B] leading-relaxed font-sans max-w-2xl mx-auto transition-all duration-700 ease-out delay-150 ${
                  heroVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                At Experio, we bring creativity, strategy and technology together to help businesses build a stronger digital presence. We focus on understanding your vision and transforming it into digital solutions that support your goals.
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 2 — OUR STORY
            Soft lavender-blue background (#F2F5FF), asymmetric editorial layout
            ==================================================================== */}
        <section
          id="about-story"
          ref={storyRef}
          aria-labelledby="about-story-heading"
          className="relative w-full py-24 sm:py-32 lg:py-36 overflow-hidden"
          style={{ backgroundColor: '#F2F5FF' }}
        >
          <div className="content-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* LEFT SIDE: Editorial Story Copy (5 cols on lg) */}
              <div
                className={`lg:col-span-5 transition-all duration-700 ease-out ${
                  storyVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {/* Small Label Pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100/70 border border-purple-200/80 shadow-sm mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#7C3AED] font-heading">
                    OUR STORY
                  </span>
                </div>

                {/* Main Heading */}
                <h2
                  id="about-story-heading"
                  className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#101B35] tracking-tight leading-[1.16] mb-6"
                >
                  Helping Businesses Build Their Digital Future.
                </h2>

                {/* Content Paragraphs */}
                <div className="space-y-4 text-base sm:text-lg text-[#64748B] leading-relaxed font-sans">
                  <p>
                    Experio is focused on helping businesses navigate the digital world with clarity and confidence. We believe that a strong digital presence is built through a combination of thoughtful design, practical strategy and reliable technology.
                  </p>
                  <p>
                    Our approach begins with understanding each business's needs. We then work towards creating digital experiences and solutions that are aligned with its objectives.
                  </p>
                </div>
              </div>

              {/* RIGHT SIDE: 3 Stacked Information Blocks (7 cols on lg) */}
              <div className="lg:col-span-7 flex flex-col space-y-5 sm:space-y-6">
                {infoBlocks.map((block, index) => {
                  const delay = prefersReducedMotion ? 0 : (index + 1) * 150
                  return (
                    <div
                      key={block.id}
                      className={`group relative rounded-2xl bg-white/90 backdrop-blur-sm border ${block.borderColor} p-6 sm:p-7 shadow-[0_4px_20px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] hover:-translate-y-1 transition-all duration-300 ease-out ${
                        storyVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                      }`}
                      style={{
                        transitionDelay: `${delay}ms`,
                      }}
                    >
                      <div className="flex items-start gap-4 sm:gap-5">
                        {/* Minimal Icon Badge */}
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-sm border border-slate-100 transition-transform duration-300 group-hover:scale-110 bg-slate-50">
                          {block.icon}
                        </div>

                        {/* Text Content */}
                        <div className="flex-1">
                          <h3 className="text-xs font-bold font-mono tracking-widest text-[#101B35] uppercase mb-2">
                            {block.title}
                          </h3>
                          <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-sans">
                            {block.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 3 — VISION & MISSION
            Deep dark navy background (#101B35), centered header,
            TWO equal-sized boxes BOTH sharing exact background color (#1E3152)
            ==================================================================== */}
        <section
          id="about-vision-mission"
          ref={visionMissionRef}
          aria-labelledby="about-vision-mission-heading"
          className="relative w-full py-24 sm:py-32 lg:py-36 overflow-hidden text-center"
          style={{ backgroundColor: '#101B35' }}
        >
          {/* Subtle ambient glow in background for SaaS depth */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"
            aria-hidden="true"
          />

          <div className="content-container relative z-10">
            {/* Centered Section Header */}
            <div
              className={`max-w-3xl mx-auto flex flex-col items-center mb-16 sm:mb-20 transition-all duration-700 ease-out ${
                visionMissionVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Small Label Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E3152]/80 border border-blue-400/30 shadow-sm mb-4">
                <span className="w-2 h-2 rounded-full bg-[#FFC300]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#FFC300] font-heading">
                  OUR DIRECTION
                </span>
              </div>

              {/* Main Heading */}
              <h2
                id="about-vision-mission-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-[1.18] mb-5"
              >
                Driven by Purpose. Guided by Vision.
              </h2>

              {/* Supporting Description */}
              <p
                className={`text-base sm:text-lg text-slate-300 leading-relaxed font-sans max-w-2xl mx-auto transition-all duration-700 ease-out delay-150 ${
                  visionMissionVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                Our vision and mission shape how we approach every project, helping us stay focused on meaningful digital experiences and long-term business growth.
              </p>
            </div>

            {/* Two Equal-Sized Cards (Grid: 1 col on mobile, 2 equal cols on desktop) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch max-w-5xl mx-auto text-left">
              {/* CARD 1 — OUR VISION */}
              <div
                className={`group relative rounded-2xl p-8 sm:p-10 border border-white/20 hover:border-[#FFC300] shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.45)] hover:-translate-y-1.5 transition-all duration-300 ease-out flex flex-col justify-between ${
                  visionMissionVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{
                  backgroundColor: '#FFFFFF',
                  transitionDelay: prefersReducedMotion ? '0ms' : '200ms',
                }}
              >
                <div>
                  {/* Top Bar: Minimal Vision Icon + Accent Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#101B35] border border-blue-900/30 flex items-center justify-center text-[#FFC300] shadow-sm transition-transform duration-300 group-hover:scale-110">
                      {/* Vision / Eye / Forward Outlook Icon */}
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>

                    <span className="text-xs font-mono font-bold tracking-widest text-[#FFC300] uppercase bg-[#101B35] px-3 py-1 rounded-full border border-[#FFC300]/30">
                      01 / VISION
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#101B35] tracking-tight mb-4 flex items-center gap-2">
                    <span>Our Vision</span>
                  </h3>

                  {/* Content Description */}
                  <p className="text-base sm:text-lg text-[#475569] font-sans leading-relaxed">
                    To become a trusted digital partner for businesses by creating meaningful online experiences, encouraging innovation and helping brands build a stronger digital future.
                  </p>
                </div>

                {/* Bottom Accent Detail */}
                <div className="pt-8 mt-8 border-t border-slate-100 flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFC300]" />
                  <span>Strategic Long-Term Value & Innovation</span>
                </div>
              </div>

              {/* CARD 2 — OUR MISSION */}
              <div
                className={`group relative rounded-2xl p-8 sm:p-10 border border-white/20 hover:border-[#FFC300] shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.45)] hover:-translate-y-1.5 transition-all duration-300 ease-out flex flex-col justify-between ${
                  visionMissionVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{
                  backgroundColor: '#FFFFFF',
                  transitionDelay: prefersReducedMotion ? '0ms' : '350ms',
                }}
              >
                <div>
                  {/* Top Bar: Minimal Mission / Target Icon + Accent Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#101B35] border border-blue-900/30 flex items-center justify-center text-[#FFC300] shadow-sm transition-transform duration-300 group-hover:scale-110">
                      {/* Mission / Target / Bullseye Icon */}
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <circle cx="12" cy="12" r="9" strokeWidth={2} />
                        <circle cx="12" cy="12" r="5" strokeWidth={2} />
                        <circle cx="12" cy="12" r="1.5" fill="currentColor" strokeWidth={1} />
                      </svg>
                    </div>

                    <span className="text-xs font-mono font-bold tracking-widest text-[#FFC300] uppercase bg-[#101B35] px-3 py-1 rounded-full border border-[#FFC300]/30">
                      02 / MISSION
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#101B35] tracking-tight mb-4 flex items-center gap-2">
                    <span>Our Mission</span>
                  </h3>

                  {/* Content Description */}
                  <p className="text-base sm:text-lg text-[#475569] font-sans leading-relaxed">
                    Our mission is to understand each business's unique needs and deliver thoughtful digital solutions through creativity, strategy and technology. We aim to make digital growth more accessible through quality work, clear communication and continuous improvement.
                  </p>
                </div>

                {/* Bottom Accent Detail */}
                <div className="pt-8 mt-8 border-t border-slate-100 flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFC300]" />
                  <span>Quality Execution & Measurable Impact</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 4 — SERVICES SHORTCUT CTA SECTION
            Warm Ivory / Cream background (#FFF9E6), center-aligned, black CTA button
            Approved layout strictly preserved with updated background color
            ==================================================================== */}
        <section
          id="about-services-shortcut"
          ref={shortcutRef}
          aria-labelledby="about-services-shortcut-heading"
          className="relative w-full py-20 sm:py-28 lg:py-32 overflow-hidden text-center"
          style={{ backgroundColor: '#FFF9E6' }}
        >
          <div className="content-container text-center">
            <div
              className={`max-w-3xl mx-auto flex flex-col items-center transition-all duration-700 ease-out ${
                shortcutVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Small Label Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE5A3]/60 border border-amber-300/60 shadow-sm mb-4">
                <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#B45309] font-heading">
                  EXPLORE WHAT WE DO
                </span>
              </div>

              {/* Main Heading */}
              <h2
                id="about-services-shortcut-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#0F172A] tracking-tight leading-[1.18] mb-4"
              >
                Discover How We Can Help Your Business Grow.
              </h2>

              {/* Supporting Description */}
              <p
                className={`text-base sm:text-lg text-[#475569] leading-relaxed font-sans max-w-2xl mx-auto mb-8 transition-all duration-700 ease-out delay-150 ${
                  shortcutVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                From digital marketing and web development to SEO, branding and AI-powered solutions, explore the services designed to strengthen your business online.
              </p>

              {/* Services Shortcut Button */}
              <button
                type="button"
                onClick={handleExploreServices}
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#111111] hover:bg-black text-white font-heading font-bold text-base tracking-wide shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#111111] focus:ring-offset-2 focus:ring-offset-[#FFF9E6]"
              >
                <span>Explore Our Services</span>
                <svg
                  className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-1.5"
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
      </main>

      {/* Reused Site Footer */}
      <Footer onOpenQuote={() => setIsQuoteModalOpen(true)} />

      {/* Interactive Get a Quote Modal */}
      {isQuoteModalOpen && (
        <QuoteModal
          isOpen={isQuoteModalOpen}
          onClose={() => setIsQuoteModalOpen(false)}
        />
      )}
    </div>
  )
}
