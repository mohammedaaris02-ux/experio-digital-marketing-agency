import React, { useEffect, useRef, useState } from 'react'
import ServiceCard from './ServiceCard'

export default function ServicesSection({ onSelectService }) {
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
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [prefersReducedMotion])

  const handleServiceClick = (title) => {
    if (onSelectService) {
      onSelectService(title)
    }
  }

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="relative w-full py-24 sm:py-32 lg:py-36 overflow-hidden bg-white"
    >
      <div className="content-container">
        {/* Section Heading: Centered at top */}
        <div
          className={`max-w-3xl mx-auto text-center mb-14 sm:mb-16 lg:mb-20 transition-all duration-700 ease-out ${
            isVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Small Label Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200/80 shadow-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800 font-heading">
              WHAT WE DO
            </span>
          </div>

          {/* Main Heading */}
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#0F172A] tracking-tight leading-[1.18] mb-4"
          >
            Everything Your Business Needs to{' '}
            <span className="text-blue-600">
              Grow Digitally
            </span>
          </h2>

          {/* Description */}
          <p className="text-base sm:text-lg text-[#64748B] leading-relaxed font-sans max-w-2xl mx-auto">
            From creative strategy to advanced technology, we build digital solutions that help businesses move forward.
          </p>
        </div>

        {/* Clean 2-Column Multi-Color Pastel Cards Grid (Desktop: 2 cols x 3 rows, Tablet: 2 cols, Mobile: 1 col) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* 01: Digital Marketing (#FFF1D6 Soft Cream) */}
          <div
            className={`flex flex-col h-full transition-all duration-700 ease-out delay-100 ${
              isVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <ServiceCard
              number="01"
              category="Performance & Growth"
              title="Digital Marketing"
              description="Data-driven multi-channel acquisition campaigns calibrated for predictable ROAS, scalable pipeline velocity, and maximum customer acquisition."
              deliverables={['Paid Search Ads', 'Meta Performance Max', 'Attribution Modeling', 'Conversion Funnels']}
              colorTheme="cream"
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              }
              geometricGraphic={
                <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
                  <defs>
                    <linearGradient id="pastel-geom-cream" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FED7AA" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#FFE5B5" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>
                  <rect x="80" y="22" width="44" height="44" rx="14" transform="rotate(45 80 22)" fill="url(#pastel-geom-cream)" />
                  <rect x="132" y="74" width="44" height="44" rx="14" transform="rotate(45 132 74)" fill="url(#pastel-geom-cream)" opacity="0.75" />
                  <rect x="80" y="126" width="44" height="44" rx="14" transform="rotate(45 80 126)" fill="url(#pastel-geom-cream)" />
                  <rect x="28" y="74" width="44" height="44" rx="14" transform="rotate(45 28 74)" fill="url(#pastel-geom-cream)" opacity="0.75" />
                </svg>
              }
              onSelectService={() => handleServiceClick('digital-marketing')}
            />
          </div>

          {/* 02: Web Design & Development (#E8F1FF Light Blue) */}
          <div
            className={`flex flex-col h-full transition-all duration-700 ease-out delay-150 ${
              isVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <ServiceCard
              number="02"
              category="Digital Experience"
              title="Web Design & Development"
              description="High-converting digital platforms blending modern liquid glass aesthetics with high-speed performance architecture."
              deliverables={['React & Next.js', 'Interactive 3D / WebGL', 'Design Systems', 'Headless CMS']}
              colorTheme="blue"
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              }
              geometricGraphic={
                <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
                  <defs>
                    <linearGradient id="pastel-geom-blue" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#BFDBFE" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>
                  <path d="M35 35 H95 A60 60 0 0 1 155 95 V155 H95 A60 60 0 0 1 35 95 Z" fill="url(#pastel-geom-blue)" opacity="0.65" />
                  <path d="M85 35 A50 50 0 0 1 135 85 H85 Z" fill="url(#pastel-geom-blue)" />
                  <path d="M35 85 H85 V135 A50 50 0 0 1 35 85 Z" fill="url(#pastel-geom-blue)" opacity="0.5" />
                </svg>
              }
              onSelectService={() => handleServiceClick('web-design')}
            />
          </div>

          {/* 03: SEO & Analytics (#EDE9FE Soft Lavender) */}
          <div
            className={`flex flex-col h-full transition-all duration-700 ease-out delay-200 ${
              isVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <ServiceCard
              number="03"
              category="Search & Telemetry"
              title="SEO & Analytics"
              description="Comprehensive technical, algorithmic and keyword optimization securing sustainable #1 search engine visibility."
              deliverables={['Technical Audits', 'Core Web Vitals', 'Search Dominance', 'Predictive Telemetry']}
              colorTheme="lavender"
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
              geometricGraphic={
                <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
                  <defs>
                    <linearGradient id="pastel-geom-lavender" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#EDE9FE" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>
                  <path d="M25 135 A105 105 0 0 1 130 30" stroke="url(#pastel-geom-lavender)" strokeWidth="16" strokeLinecap="round" opacity="0.4" />
                  <path d="M55 135 A75 75 0 0 1 130 60" stroke="url(#pastel-geom-lavender)" strokeWidth="16" strokeLinecap="round" opacity="0.7" />
                  <path d="M85 135 A45 45 0 0 1 130 90" stroke="url(#pastel-geom-lavender)" strokeWidth="16" strokeLinecap="round" />
                  <circle cx="128" cy="128" r="14" fill="url(#pastel-geom-lavender)" />
                </svg>
              }
              onSelectService={() => handleServiceClick('seo-analytics')}
            />
          </div>

          {/* 04: Social Media Marketing (#FCE7F3 Soft Pink) */}
          <div
            className={`flex flex-col h-full transition-all duration-700 ease-out delay-250 ${
              isVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <ServiceCard
              number="04"
              category="Brand Engagement"
              title="Social Media Marketing"
              description="High-impact storytelling and community-scaling narratives that build viral reach and brand authority."
              deliverables={['Viral Content', 'Paid Retargeting', 'Creator Network', 'Community Growth']}
              colorTheme="pink"
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
              }
              geometricGraphic={
                <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
                  <defs>
                    <linearGradient id="pastel-geom-pink" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FBCFE8" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#FCE7F3" stopOpacity="0.35" />
                    </linearGradient>
                  </defs>
                  <circle cx="70" cy="70" r="42" fill="url(#pastel-geom-pink)" opacity="0.65" />
                  <circle cx="102" cy="90" r="38" fill="url(#pastel-geom-pink)" opacity="0.55" />
                  <circle cx="82" cy="110" r="34" fill="url(#pastel-geom-pink)" opacity="0.75" />
                </svg>
              }
              onSelectService={() => handleServiceClick('social-media')}
            />
          </div>

          {/* 05: Branding & Graphic Design (#E0F7F1 Mint Green) */}
          <div
            className={`flex flex-col h-full transition-all duration-700 ease-out delay-300 ${
              isVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <ServiceCard
              number="05"
              category="Visual Identity"
              title="Branding & Graphic Design"
              description="Distinct visual identities, typography guidelines, and 3D brand assets that command market recognition."
              deliverables={['Brand Identity', 'Design Tokens', 'Motion Assets', 'Style Guides']}
              colorTheme="mint"
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4 5 5 0 013-4.5 4 4 0 014.5-3 5 5 0 014.5 3 4 4 0 013 4.5 5 5 0 01-4 4.5h-7z" />
                </svg>
              }
              geometricGraphic={
                <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
                  <defs>
                    <linearGradient id="pastel-geom-mint" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#99F6E4" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#E0F7F1" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>
                  <path d="M80 80 C80 35 125 35 125 80 C125 125 80 125 80 80 Z" fill="url(#pastel-geom-mint)" />
                  <path d="M80 80 C35 80 35 35 80 35 C125 35 125 80 80 80 Z" fill="url(#pastel-geom-mint)" opacity="0.65" />
                  <path d="M80 80 C80 125 35 125 35 80 C35 35 80 35 80 80 Z" fill="url(#pastel-geom-mint)" opacity="0.45" />
                  <path d="M80 80 C125 80 125 125 80 125 C35 125 35 80 80 80 Z" fill="url(#pastel-geom-mint)" opacity="0.65" />
                </svg>
              }
              onSelectService={() => handleServiceClick('branding-design')}
            />
          </div>

          {/* 06: AI & Automation (#FFF0E5 Soft Peach) */}
          <div
            className={`flex flex-col h-full transition-all duration-700 ease-out delay-350 ${
              isVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <ServiceCard
              number="06"
              category="Intelligent Systems"
              title="AI & Automation"
              description="Autonomous agentic workflows and intelligent predictive systems that eliminate manual bottlenecks at scale."
              deliverables={['Agentic Workflows', 'LLM Integration', 'Custom Pipelines', 'Workflow Automations']}
              colorTheme="peach"
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
              geometricGraphic={
                <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
                  <defs>
                    <linearGradient id="pastel-geom-peach" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FED7AA" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#FFF0E5" stopOpacity="0.35" />
                    </linearGradient>
                  </defs>
                  <rect x="70" y="28" width="44" height="44" rx="14" transform="rotate(45 70 28)" fill="url(#pastel-geom-peach)" />
                  <rect x="70" y="88" width="44" height="44" rx="14" transform="rotate(45 70 88)" fill="url(#pastel-geom-peach)" opacity="0.75" />
                  <path d="M70 70 L70 88" stroke="url(#pastel-geom-peach)" strokeWidth="10" strokeLinecap="round" />
                </svg>
              }
              onSelectService={() => handleServiceClick('ai-automation')}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
