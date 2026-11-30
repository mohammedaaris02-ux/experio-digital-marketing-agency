import React, { useEffect, useRef, useState } from 'react'
import PortfolioHeader from './PortfolioHeader'
import PortfolioCard from './PortfolioCard'
import {
  NovaPayMockup,
  SynthetixMockup,
  AuraLuxeMockup,
  PulseMetricsMockup,
} from './PortfolioMockups'

export default function PortfolioSection({ onSelectProject, onViewAllProjects }) {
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
    if (prefersReducedMotion) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [prefersReducedMotion])

  const handleProjectClick = (projectTitle) => {
    if (onSelectProject) {
      onSelectProject(projectTitle)
    }
  }

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      aria-labelledby="portfolio-heading"
      className="relative w-full py-20 sm:py-28 lg:py-36 overflow-hidden bg-gradient-to-br from-[#EEF2FF] via-[#F3E8FF] to-[#E0F2FE] border-t border-b border-indigo-100/60 shadow-inner"
    >
      {/* 1. Seamless Top & Bottom Section Transitions */}
      <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-white/80 via-[#EEF2FF]/60 to-transparent pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#F2F6FE]/90 via-[#E0F2FE]/50 to-transparent pointer-events-none -z-10" />

      {/* 2. Distinct SaaS Multi-Color Atmospheric Light & Geometric Lines */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        {/* Deep Blue & Indigo Ambient Glow (Top Right) */}
        <div className="absolute -top-16 -right-20 w-[32rem] h-[32rem] rounded-full bg-gradient-to-br from-blue-500/20 via-indigo-500/18 to-transparent blur-3xl" />
        
        {/* Lavender & Violet Ambient Light (Center Left) */}
        <div className="absolute top-1/3 -left-28 w-[34rem] h-[34rem] rounded-full bg-gradient-to-tr from-purple-500/18 via-violet-400/15 to-transparent blur-3xl" />
        
        {/* Subtle Cyan Highlight (Bottom Center-Left) */}
        <div className="absolute bottom-16 left-1/4 w-[28rem] h-[28rem] rounded-full bg-gradient-to-tr from-cyan-400/20 via-sky-300/15 to-transparent blur-3xl" />

        {/* Soft Pink & Amber Warmth (Bottom Right) */}
        <div className="absolute -bottom-16 right-10 w-[30rem] h-[30rem] rounded-full bg-gradient-to-tl from-pink-400/18 via-orange-300/15 to-transparent blur-3xl" />

        {/* Subtle Liquid Glass Reflection Discs */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full border border-white/60 bg-white/[0.03] backdrop-blur-3xl pointer-events-none" />

        {/* Technical Curved Vector Lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-45"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1440 1000"
        >
          <defs>
            <linearGradient id="saas-line-gradient-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.45" />
              <stop offset="35%" stopColor="#7C3AED" stopOpacity="0.4" />
              <stop offset="70%" stopColor="#06B6D4" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#EC4899" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="saas-line-gradient-2" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#2563EB" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <path
            d="M -100 160 C 250 240, 580 80, 980 200 C 1220 260, 1380 180, 1540 240"
            fill="none"
            stroke="url(#saas-line-gradient-1)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <path
            d="M -60 520 C 320 420, 720 680, 1120 480 C 1320 380, 1450 440, 1560 410"
            fill="none"
            stroke="url(#saas-line-gradient-2)"
            strokeWidth="1.5"
          />
          <path
            d="M -40 850 C 380 720, 840 920, 1260 780 C 1420 730, 1500 760, 1580 740"
            fill="none"
            stroke="url(#saas-line-gradient-1)"
            strokeWidth="1.25"
          />
        </svg>
      </div>

      <div className="content-container">
        {/* Section Header */}
        <div
          className={`transition-all duration-700 ease-out ${
            isVisible || prefersReducedMotion
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <PortfolioHeader onViewAllProjects={onViewAllProjects} />
        </div>

        {/* 3. Four Equal-Sized Project Boxes (Desktop: 4 columns in 1 row; Tablet: 2x2; Mobile: 1 col) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-7 items-stretch">
          {/* Card 1: NovaPay (Blue + Violet) */}
          <div
            className={`flex flex-col h-full transition-all duration-700 ease-out delay-100 ${
              isVisible || prefersReducedMotion
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-12'
            }`}
          >
            <PortfolioCard
              category="Fintech Platform"
              title="NovaPay – Intelligence & Global Payments"
              description="Complete digital transformation, modular SaaS dashboard architecture, and 3D design system driving high-velocity settlement across 40+ countries."
              tags={['React', 'Fintech', '3D System']}
              themeKey="bluePurple"
              previewMockup={<NovaPayMockup />}
              onViewProject={() => handleProjectClick('novapay')}
              className="h-full"
            />
          </div>

          {/* Card 2: Synthetix (Cyan + Electric Blue) */}
          <div
            className={`flex flex-col h-full transition-all duration-700 ease-out delay-200 ${
              isVisible || prefersReducedMotion
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-12'
            }`}
          >
            <PortfolioCard
              category="AI & Cloud Intelligence"
              title="Synthetix – Neural Workflow Automation"
              description="AI-driven workflow pipeline with interactive node canvas, zero-shot classifier and sub-15ms vector streaming analytics."
              tags={['Generative AI', 'Vector Canvas', 'Cloud']}
              themeKey="cyanBlue"
              previewMockup={<SynthetixMockup />}
              onViewProject={() => handleProjectClick('synthetix')}
              className="h-full"
            />
          </div>

          {/* Card 3: Aura Luxe (Pink + Purple) */}
          <div
            className={`flex flex-col h-full transition-all duration-700 ease-out delay-300 ${
              isVisible || prefersReducedMotion
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-12'
            }`}
          >
            <PortfolioCard
              category="Digital Flagship"
              title="Aura Luxe – Immersive Scent Atelier"
              description="High-end editorial e-commerce platform blending WebGL 3D product customizers with high-conversion sensory storytelling."
              tags={['WebGL 3D', 'E-Commerce', 'Branding']}
              themeKey="pinkViolet"
              previewMockup={<AuraLuxeMockup />}
              onViewProject={() => handleProjectClick('aura-luxe')}
              className="h-full"
            />
          </div>

          {/* Card 4: PulseMetrics (Coral + Orange) */}
          <div
            className={`flex flex-col h-full transition-all duration-700 ease-out delay-400 ${
              isVisible || prefersReducedMotion
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-12'
            }`}
          >
            <PortfolioCard
              category="Growth & Attribution"
              title="PulseMetrics – Omnichannel Attribution"
              description="Full-funnel marketing intelligence platform consolidating multi-touch attribution across Google, Meta, and organic channels with actionable ROAS."
              tags={['Attribution', 'Performance', 'BI Hub']}
              themeKey="coralEmerald"
              previewMockup={<PulseMetricsMockup />}
              onViewProject={() => handleProjectClick('pulsemetrics')}
              className="h-full"
            />
          </div>
        </div>

        {/* Centered Portfolio CTA Button Beneath Content */}
        <div
          className={`mt-12 sm:mt-16 text-center transition-all duration-700 ease-out delay-500 ${
            isVisible || prefersReducedMotion
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <button
            type="button"
            onClick={onViewAllProjects}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-heading font-semibold text-base shadow-[0_8px_25px_-4px_rgba(37,99,235,0.35)] hover:shadow-[0_12px_35px_-4px_rgba(124,58,237,0.45)] hover:brightness-105 active:brightness-95 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-purple-400/50"
            aria-label="View all portfolio projects"
          >
            <span className="relative z-10 tracking-wide">
              View All Projects
            </span>
            <span className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full bg-white/20 text-white transition-transform duration-300 group-hover:translate-x-1 shadow-sm">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
