import React, { useEffect, useRef, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import QuoteModal from '../components/QuoteModal'
import {
  NovaPayMockup,
  SynthetixMockup,
  AuraLuxeMockup,
  PulseMetricsMockup,
  BusinessWebsiteMockup,
  BrandIdentityMockup,
} from '../components/PortfolioMockups'

// 6 Projects: 4 Reused from Home page + 2 Sample/Demo projects
const portfolioProjects = [
  {
    id: 'novapay',
    title: 'NovaPay – Intelligence & Global Payments',
    category: 'Fintech Platform',
    categoryBadge: 'bg-blue-50 text-blue-600 border-blue-200/80',
    description:
      'Complete digital transformation, modular SaaS dashboard architecture, and 3D design system driving high-velocity settlement across 40+ countries.',
    tags: ['React', 'Fintech', '3D System'],
    mockup: <NovaPayMockup />,
    isSample: false,
    details: {
      deliverables: ['SaaS Dashboard Architecture', 'High-Velocity Settlement Engine', '3D Design Tokens'],
      outcome: '99.99% settlement uptime across 40+ global currencies.',
    },
  },
  {
    id: 'synthetix',
    title: 'Synthetix – Neural Workflow Automation',
    category: 'AI & Cloud Intelligence',
    categoryBadge: 'bg-purple-50 text-purple-600 border-purple-200/80',
    description:
      'AI-driven workflow pipeline with interactive node canvas, zero-shot classifier and sub-15ms vector streaming analytics.',
    tags: ['Generative AI', 'Vector Canvas', 'Cloud'],
    mockup: <SynthetixMockup />,
    isSample: false,
    details: {
      deliverables: ['Node-Based Flow Canvas', 'Vector Embedding Pipeline', 'Sub-15ms Latency Analytics'],
      outcome: 'Reduced manual orchestration overhead by 78%.',
    },
  },
  {
    id: 'aura-luxe',
    title: 'Aura Luxe – Immersive Scent Atelier',
    category: 'Digital Flagship',
    categoryBadge: 'bg-rose-50 text-rose-600 border-rose-200/80',
    description:
      'High-end editorial e-commerce platform blending WebGL 3D product customizers with high-conversion sensory storytelling.',
    tags: ['WebGL 3D', 'E-Commerce', 'Branding'],
    mockup: <AuraLuxeMockup />,
    isSample: false,
    details: {
      deliverables: ['WebGL 3D Bottle Configurator', 'Sensory Storytelling Micro-Interactions', 'Headless Checkout'],
      outcome: '+185% increase in flagship average order value.',
    },
  },
  {
    id: 'pulsemetrics',
    title: 'PulseMetrics – Omnichannel Attribution',
    category: 'Growth & Attribution',
    categoryBadge: 'bg-amber-50 text-amber-600 border-amber-200/80',
    description:
      'Full-funnel marketing intelligence platform consolidating multi-touch attribution across Google, Meta, and organic channels with actionable ROAS.',
    tags: ['Attribution', 'Performance', 'BI Hub'],
    mockup: <PulseMetricsMockup />,
    isSample: false,
    details: {
      deliverables: ['Cross-Channel ROAS Dashboard', 'Multi-Touch Attribution Engine', 'Predictive LTV Model'],
      outcome: '+142% blended ad spend efficiency lift.',
    },
  },
  {
    id: 'digital-business',
    title: 'Digital Business Website',
    category: 'Web Design & Development',
    categoryBadge: 'bg-blue-50 text-blue-600 border-blue-200/80',
    description:
      'A modern business website concept focused on professional presentation, responsive design and clear user experience.',
    tags: ['Web Concept', 'Responsive UI', 'Sample Project'],
    mockup: <BusinessWebsiteMockup />,
    isSample: true,
    sampleLabel: 'Sample Project',
    details: {
      deliverables: ['Bespoke Responsive Layout', 'Sub-Second Page Performance', 'Clear Call-to-Action Flows'],
      outcome: 'Engineered as an interactive design reference for enterprise clients.',
    },
  },
  {
    id: 'creative-brand',
    title: 'Creative Brand Identity',
    category: 'Branding & Graphic Design',
    categoryBadge: 'bg-teal-50 text-teal-600 border-teal-200/80',
    description:
      'A creative brand identity concept showcasing visual consistency, modern design and a distinctive brand presentation.',
    tags: ['Brand Identity', 'Visual System', 'Sample Project'],
    mockup: <BrandIdentityMockup />,
    isSample: true,
    sampleLabel: 'Sample Project',
    details: {
      deliverables: ['Design Token Color System', 'Typography Scale & Hierarchy', 'Multi-Platform Asset Kit'],
      outcome: 'Structured as a comprehensive visual benchmark for modern identity systems.',
    },
  },
]


export default function Portfolio() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false)
  const [activeProjectModal, setActiveProjectModal] = useState(null)

  const [heroVisible, setHeroVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [projectsVisible, setProjectsVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [approachVisible, setApproachVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [contactVisible, setContactVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const heroRef = useRef(null)
  const projectsRef = useRef(null)
  const approachRef = useRef(null)
  const contactRef = useRef(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (e) => {
      setPrefersReducedMotion(e.matches)
      if (e.matches) {
        setHeroVisible(true)
        setProjectsVisible(true)
        setApproachVisible(true)
        setContactVisible(true)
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

    const projectsObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setProjectsVisible(true)
          projectsObserver.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    const approachObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setApproachVisible(true)
          approachObserver.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    const contactObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setContactVisible(true)
          contactObserver.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (heroRef.current) heroObserver.observe(heroRef.current)
    if (projectsRef.current) projectsObserver.observe(projectsRef.current)
    if (approachRef.current) approachObserver.observe(approachRef.current)
    if (contactRef.current) contactObserver.observe(contactRef.current)

    return () => {
      heroObserver.disconnect()
      projectsObserver.disconnect()
      approachObserver.disconnect()
      contactObserver.disconnect()
    }
  }, [prefersReducedMotion])

  // Body scroll lock for project detail modal
  useEffect(() => {
    if (activeProjectModal) {
      document.body.style.overflow = 'hidden'
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setActiveProjectModal(null)
      }
      window.addEventListener('keydown', handleKeyDown)
      return () => {
        document.body.style.overflow = 'unset'
        window.removeEventListener('keydown', handleKeyDown)
      }
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [activeProjectModal])

  const handleContactNavigation = () => {
    setActiveProjectModal(null)
    window.location.hash = '#contact'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const handleExploreServices = () => {
    window.location.hash = '#/services'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  // Deep-link to project from URL hash or param
  useEffect(() => {
    const handleProjectDeepLink = () => {
      const hash = window.location.hash.toLowerCase()
      if (hash.includes('project-') || hash.includes('/portfolio#')) {
        const matched = portfolioProjects.find((p) => hash.includes(p.id))
        if (matched) {
          const elem = document.getElementById(`project-${matched.id}`)
          if (elem) {
            elem.scrollIntoView({ behavior: 'smooth', block: 'center' })
          }
          setActiveProjectModal(matched)
        }
      }
    }

    handleProjectDeepLink()
    window.addEventListener('hashchange', handleProjectDeepLink)
    return () => window.removeEventListener('hashchange', handleProjectDeepLink)
  }, [])

  
  // Section 3: Why Our Work Matters
  const approachBlocks = [
    {
      id: 'purposeful',
      title: 'Purposeful Design',
      description: 'Every design decision should support a clear user and business goal.',
      icon: (
        <svg className="w-6 h-6 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      id: 'user-focused',
      title: 'User-Focused Experience',
      description: 'Create digital experiences that are easy to understand and navigate.',
      icon: (
        <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
    {
      id: 'creative',
      title: 'Creative Thinking',
      description: 'Bring fresh ideas and thoughtful solutions to every project.',
      icon: (
        <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      id: 'execution',
      title: 'Quality Execution',
      description: 'Focus on consistency, responsiveness and attention to detail.',
      icon: (
        <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ),
    },
  ]

  return (
    <div className="relative min-h-screen text-slate-900 overflow-x-clip bg-[#FFFFFF]">
      {/* Floating Liquid Glass Header with Active Underline for Portfolio */}
      <Header onOpenQuote={() => setIsQuoteModalOpen(true)} activePage="portfolio" />

      <main id="main-content">
        {/* ====================================================================
            SECTION 1 — PORTFOLIO HERO
            Soft Lavender-Blue background (#F2F5FF), centered layout, elegant typography
            ==================================================================== */}
        <section
          id="portfolio-hero"
          ref={heroRef}
          aria-labelledby="portfolio-hero-heading"
          className="relative w-full pt-36 sm:pt-44 lg:pt-48 pb-20 sm:pb-28 lg:pb-32 overflow-hidden text-center"
          style={{ backgroundColor: '#F2F5FF' }}
        >
          <div className="content-container">
            <div
              className={`max-w-4xl mx-auto flex flex-col items-center transition-all duration-700 ease-out ${
                heroVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Small Label Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100/70 border border-blue-200/80 shadow-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600 font-heading">
                  OUR PORTFOLIO
                </span>
              </div>

              {/* Main Heading */}
              <h1
                id="portfolio-hero-heading"
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-[#0F172A] tracking-tight leading-[1.14] mb-6 max-w-3xl"
              >
                Ideas Into Reality.{' '}
                <span className="text-blue-600">Work That Speaks.</span>
              </h1>

              {/* Supporting Description */}
              <p
                className={`text-base sm:text-lg lg:text-xl text-[#64748B] leading-relaxed font-sans max-w-2xl mx-auto transition-all duration-700 ease-out delay-150 ${
                  heroVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                Explore our selected projects and discover how creativity, thoughtful design and technology come together to create meaningful digital experiences for businesses.
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 2 — SELECTED WORK (SIX PROJECT CARDS)
            Warm Ivory / Cream background (#FFF9E6), 3 cols x 2 rows, pure white cards (#FFFFFF)
            ==================================================================== */}
        <section
          id="portfolio-grid"
          ref={projectsRef}
          aria-labelledby="portfolio-grid-heading"
          className="relative w-full py-24 sm:py-32 lg:py-36 overflow-hidden"
          style={{ backgroundColor: '#FFF9E6' }}
        >
          <div className="content-container">
            {/* Section Header */}
            <div
              className={`max-w-3xl mx-auto text-center mb-16 sm:mb-20 transition-all duration-700 ease-out ${
                projectsVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Small Label Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 shadow-sm mb-4">
                <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#B45309] font-heading">
                  SELECTED WORK
                </span>
              </div>

              {/* Heading */}
              <h2
                id="portfolio-grid-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#0F172A] tracking-tight leading-[1.18] mb-4"
              >
                A Collection of Our Creative Work.
              </h2>

              {/* Description */}
              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed font-sans max-w-2xl mx-auto">
                Every project represents a different idea, challenge and approach. Explore our work and discover the possibilities of thoughtful digital experiences.
              </p>
            </div>

            {/* Grid of Six Equal-Width White Project Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-20 sm:mb-24">
              {portfolioProjects.map((project, index) => {
                const delay = prefersReducedMotion ? 0 : (index + 1) * 100
                return (
                  <article
                    key={project.id}
                    id={`project-${project.id}`}
                    onClick={() => setActiveProjectModal(project)}
                    tabIndex={0}
                    role="button"
                    aria-label={`View details for ${project.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActiveProjectModal(project)
                      }
                    }}
                    className={`group relative rounded-3xl p-6 sm:p-7 border border-slate-200/90 hover:border-blue-400/50 shadow-[0_4px_20px_rgba(15,23,42,0.04)] hover:shadow-[0_16px_36px_rgba(15,23,42,0.08)] hover:-translate-y-1.5 transition-all duration-300 ease-out flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 ${
                      projectsVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
                    style={{
                      backgroundColor: '#FFFFFF',
                      transitionDelay: `${delay}ms`,
                    }}
                  >
                    <div>
                      {/* Project Visual / Mockup Preview Frame */}
                      <div className="w-full h-48 sm:h-52 rounded-2xl overflow-hidden mb-6 shadow-sm border border-slate-100 group-hover:scale-[1.02] transition-transform duration-300">
                        {project.mockup}
                      </div>

                      {/* Header Row: Category Badge + Sample Flag */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className={`text-[11px] font-bold font-mono tracking-wider uppercase px-2.5 py-1 rounded-full border ${project.categoryBadge}`}>
                          {project.category}
                        </span>

                        {project.isSample ? (
                          <span className="text-[10px] font-bold font-mono uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                            {project.sampleLabel}
                          </span>
                        ) : (
                          <span className="text-xs font-mono font-bold text-slate-400">
                            0{index + 1}
                          </span>
                        )}
                      </div>

                      {/* Project Title */}
                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#0F172A] tracking-tight leading-snug mb-3 group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </h3>

                      {/* Project Description */}
                      <p className="text-sm sm:text-base text-[#475569] font-sans leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs text-slate-600 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Indicator: View Project */}
                    <div className="pt-4 border-t border-slate-100 mt-auto flex items-center justify-between">
                      <span className="text-sm font-bold font-heading text-[#0F172A] group-hover:text-blue-600 transition-colors">
                        View Project
                      </span>
                      <span className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-blue-600 group-hover:text-white text-slate-700 flex items-center justify-center transition-all duration-300 shadow-sm">
                        <svg
                          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </span>
                    </div>
                  </article>
                )
              })}
            </div>

            {/* ====================================================================
                SERVICES SHORTCUT BELOW PORTFOLIO GRID
                Centered banner guiding users to the Services page
                ==================================================================== */}
            <div className="max-w-2xl mx-auto rounded-3xl bg-white/90 backdrop-blur-sm border border-amber-200/80 p-8 sm:p-10 text-center shadow-[0_8px_30px_rgba(217,119,6,0.06)]">
              <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#0F172A] tracking-tight mb-3">
                Looking for the Right Digital Solution?
              </h3>
              <p className="text-base text-[#64748B] font-sans leading-relaxed mb-6 max-w-lg mx-auto">
                Explore our services and discover how we can help bring your next idea to life.
              </p>
              <button
                type="button"
                onClick={handleExploreServices}
                className="group inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-[#111111] hover:bg-black text-white font-heading font-bold text-sm tracking-wide shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#111111] focus:ring-offset-2 focus:ring-offset-[#FFF9E6]"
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

        {/* ====================================================================
            SECTION 3 — WHY OUR WORK MATTERS
            Soft Mint Pastel background (#EAF7F2), 4 aligned approach blocks
            ==================================================================== */}
        <section
          id="why-work-matters"
          ref={approachRef}
          aria-labelledby="why-work-matters-heading"
          className="relative w-full py-24 sm:py-32 lg:py-36 overflow-hidden"
          style={{ backgroundColor: '#EAF7F2' }}
        >
          <div className="content-container">
            {/* Centered Section Header */}
            <div
              className={`max-w-3xl mx-auto text-center mb-16 sm:mb-20 transition-all duration-700 ease-out ${
                approachVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Small Label Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100/80 border border-teal-200/80 shadow-sm mb-4">
                <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488] font-heading">
                  OUR APPROACH
                </span>
              </div>

              {/* Main Heading */}
              <h2
                id="why-work-matters-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#0F172A] tracking-tight leading-[1.18] mb-4"
              >
                Thoughtful Work. Meaningful Digital Experiences.
              </h2>

              {/* Supporting Description */}
              <p className="text-base sm:text-lg text-[#334155] leading-relaxed font-sans max-w-2xl mx-auto">
                We believe great digital work goes beyond appearance. Every experience should have a clear purpose, thoughtful execution and a meaningful connection with its audience.
              </p>
            </div>

            {/* Four Aligned Content Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
              {approachBlocks.map((item, index) => {
                const delay = prefersReducedMotion ? 0 : (index + 1) * 120
                return (
                  <div
                    key={item.id}
                    className={`group relative rounded-2xl bg-white/95 backdrop-blur-sm p-7 border border-teal-100 shadow-[0_4px_20px_rgba(13,148,136,0.04)] hover:shadow-[0_12px_28px_rgba(13,148,136,0.08)] hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col justify-between ${
                      approachVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
                    style={{
                      transitionDelay: `${delay}ms`,
                    }}
                  >
                    <div>
                      {/* Icon Container */}
                      <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center mb-5 shadow-sm transition-transform duration-300 group-hover:scale-110">
                        {item.icon}
                      </div>

                      {/* Title */}
                      <h3 className="text-lg sm:text-xl font-bold font-heading text-[#0F172A] mb-3 leading-snug">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm sm:text-base text-[#475569] font-sans leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Bottom Accent */}
                    <div className="pt-6 mt-6 border-t border-teal-50 flex items-center gap-2 text-xs font-semibold text-teal-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
                      <span>Experio Standard</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 4 — CONTACT SHORTCUT
            Solid Golden Yellow background (#FFC300), center-aligned, black CTA button
            ==================================================================== */}
        <section
          id="portfolio-contact-shortcut"
          ref={contactRef}
          aria-labelledby="portfolio-contact-heading"
          className="relative w-full py-20 sm:py-28 lg:py-32 overflow-hidden text-[#111111] text-center"
          style={{ backgroundColor: '#FFC300' }}
        >
          <div className="content-container text-center">
            <div
              className={`max-w-3xl mx-auto flex flex-col items-center transition-all duration-700 ease-out ${
                contactVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Small Label Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/10 border border-black/15 shadow-sm mb-4">
                <span className="w-2 h-2 rounded-full bg-[#111111]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#111111] font-heading">
                  HAVE A PROJECT IN MIND?
                </span>
              </div>

              {/* Main Heading */}
              <h2
                id="portfolio-contact-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-tight leading-[1.18] mb-4"
              >
                Let's Create Something Meaningful Together.
              </h2>

              {/* Supporting Description */}
              <p className="text-base sm:text-lg text-[#222222] leading-relaxed font-sans max-w-2xl mx-auto mb-8">
                Have an idea or business goal in mind? Let's discuss your requirements and explore how we can turn your vision into a meaningful digital experience.
              </p>

              {/* Black CTA Button: Get In Touch */}
              <button
                type="button"
                onClick={handleContactNavigation}
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#111111] hover:bg-black text-white font-heading font-bold text-base tracking-wide shadow-xl hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#111111] focus:ring-offset-2 focus:ring-offset-[#FFC300]"
              >
                <span>Get In Touch</span>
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

      {/* Interactive Project Detail Modal */}
      {activeProjectModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveProjectModal(null)
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border border-slate-100 flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-[11px] font-bold font-mono tracking-wider uppercase px-2.5 py-0.5 rounded-full border ${activeProjectModal.categoryBadge}`}>
                      {activeProjectModal.category}
                    </span>
                    {activeProjectModal.isSample && (
                      <span className="text-[10px] font-bold font-mono uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                        {activeProjectModal.sampleLabel}
                      </span>
                    )}
                  </div>
                  <h3 id="portfolio-modal-title" className="text-2xl sm:text-3xl font-extrabold font-heading text-[#0F172A] leading-tight">
                    {activeProjectModal.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProjectModal(null)}
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
                  aria-label="Close project modal"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Preview */}
              <div className="w-full h-52 sm:h-56 rounded-2xl overflow-hidden mb-6 shadow-sm border border-slate-100">
                {activeProjectModal.mockup}
              </div>

              {/* Description */}
              <p className="text-base text-[#475569] font-sans leading-relaxed mb-6">
                {activeProjectModal.description}
              </p>

              {/* Deliverables & Outcome */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 mb-6 space-y-3">
                <h4 className="text-xs font-bold font-mono tracking-widest text-slate-700 uppercase">
                  KEY HIGHLIGHTS & DELIVERABLES
                </h4>
                <ul className="space-y-1.5">
                  {activeProjectModal.details?.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-[#475569]">
                      <svg className="w-4 h-4 text-emerald-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 border-t border-slate-200/60 text-xs text-slate-500 font-sans">
                  <strong>Impact:</strong> {activeProjectModal.details?.outcome}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveProjectModal(null)}
                className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-heading font-bold text-sm transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveProjectModal(null)
                  handleContactNavigation()
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#111111] hover:bg-black text-white font-heading font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all"
              >
                <span>Discuss Project</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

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
