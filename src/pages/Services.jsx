import React, { useEffect, useRef, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import QuoteModal from '../components/QuoteModal'

// 6 Services with exact bullet points and unique detailed popup contents
const servicesList = [
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    accentColor: 'text-[#D97706]',
    accentBg: 'bg-[#D97706]',
    iconBadgeBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
    bullets: [
      'Strategic digital campaigns.',
      'Online brand visibility.',
      'Audience engagement.',
      'Campaign performance improvement.',
    ],
    detailedDesc:
      'Our digital marketing services are built to accelerate your business growth through strategic planning, precision audience targeting, and continuous performance optimization across high-impact digital channels.',
    whatIncludes: [
      'Target audience analysis & competitor benchmarking',
      'Multi-channel paid advertising (Google Ads & Meta Ads)',
      'Conversion-focused copywriting & ad creative design',
      'A/B testing for landing pages and promotional messaging',
      'End-to-end campaign tracking and monthly ROI reporting',
    ],
    benefits: [
      'Higher quality inbound leads and direct conversions',
      'Measurable return on advertising investment (ROAS)',
      'Consistent brand reach across web and mobile platforms',
      'Data-driven insights to refine ongoing marketing strategy',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    id: 'web-design',
    title: 'Web Design & Development',
    accentColor: 'text-[#2563EB]',
    accentBg: 'bg-[#2563EB]',
    iconBadgeBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
    bullets: [
      'Responsive website development.',
      'Modern UI/UX design.',
      'Business and portfolio websites.',
      'Website performance and usability.',
    ],
    detailedDesc:
      'We engineer modern, responsive, and blazing-fast web applications designed with modern aesthetics and intuitive user journeys that transform everyday visitors into loyal clients.',
    whatIncludes: [
      'Bespoke visual design and interactive wireframes',
      'Full-stack responsive frontend engineering with modern frameworks',
      'Speed optimization & Google Core Web Vitals compliance',
      'Accessible, mobile-first design across all screen resolutions',
      'Content Management System (CMS) configuration and training',
    ],
    benefits: [
      'Superior brand perception through premium visual design',
      'Significantly lower bounce rates with sub-second page loads',
      'Seamless user experience across smartphones, tablets, and desktops',
      'Scalable codebase built for long-term reliability and updates',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'seo-analytics',
    title: 'SEO & Analytics',
    accentColor: 'text-[#7C3AED]',
    accentBg: 'bg-[#7C3AED]',
    iconBadgeBg: 'bg-purple-50 text-purple-600 border-purple-200/80',
    bullets: [
      'Search engine optimization.',
      'Keyword research.',
      'On-page SEO.',
      'Website performance tracking.',
    ],
    detailedDesc:
      'We help your website rank where your highest-intent buyers are searching. Through methodical technical optimization, strategic content planning, and actionable analytics, we build compounding organic visibility.',
    whatIncludes: [
      'In-depth technical SEO site architecture audits',
      'High-intent search query and competitive gap research',
      'On-page content optimization and structured schema markup',
      'Google Search Console and Google Analytics 4 configuration',
      'Custom interactive analytics dashboards and rank monitoring',
    ],
    benefits: [
      'Sustainable, compound organic traffic without ongoing ad spend',
      'Dominant visibility for competitive industry search terms',
      'Clear visibility into customer acquisition funnels and behavior',
      'Enhanced website crawlability, indexation, and technical health',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    id: 'social-media',
    title: 'Social Media Marketing',
    accentColor: 'text-[#DB2777]',
    accentBg: 'bg-[#DB2777]',
    iconBadgeBg: 'bg-pink-50 text-pink-600 border-pink-200/80',
    bullets: [
      'Social media strategy.',
      'Content planning.',
      'Social media account management.',
      'Audience engagement.',
    ],
    detailedDesc:
      'We build engaging brand communities on the channels that matter most to your audience. From strategic content calendars to high-converting creative carousels, we make your brand voice heard.',
    whatIncludes: [
      'Comprehensive multi-channel social media roadmap',
      'Visual content creation (carousels, reels, graphics & copy)',
      'Monthly publishing schedule and proactive community engagement',
      'Hashtag architecture, audience growth, and trend monitoring',
      'Detailed social reach, engagement rate, and follower analysis',
    ],
    benefits: [
      'Active, loyal brand community that amplifies your message',
      'Consistent and authoritative brand presence across social platforms',
      'Direct relationship building with potential buyers and advocates',
      'Increased referral traffic directed right to your website',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
      </svg>
    ),
  },
  {
    id: 'branding-design',
    title: 'Branding & Graphic Design',
    accentColor: 'text-[#0D9488]',
    accentBg: 'bg-[#0D9488]',
    iconBadgeBg: 'bg-teal-50 text-teal-600 border-teal-200/80',
    bullets: [
      'Brand identity development.',
      'Creative graphic designs.',
      'Social media creatives.',
      'Marketing materials.',
    ],
    detailedDesc:
      'We craft memorable visual identities that stand out in crowded markets. Our branding work combines strategic positioning with bespoke graphic design to give your business an authentic, enduring impression.',
    whatIncludes: [
      'Primary & secondary logo system with iconography',
      'Brand guidelines: typography hierarchy, color palette & usage rules',
      'Digital marketing collateral, social assets & presentation decks',
      'Print-ready brand stationary, brochures & marketing packaging',
      'Vector asset export library in all standard industry formats',
    ],
    benefits: [
      'Immediate credibility and emotional trust with your audience',
      'Cohesive visual identity that makes every marketing asset recognizable',
      'Clear brand differentiation against competitors',
      'Evergreen design assets that scale effortlessly as you grow',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4 5 5 0 013-4.5 4 4 0 014.5-3 5 5 0 014.5 3 4 4 0 013 4.5 5 5 0 01-4 4.5h-7z" />
      </svg>
    ),
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    accentColor: 'text-[#EA580C]',
    accentBg: 'bg-[#EA580C]',
    iconBadgeBg: 'bg-orange-50 text-orange-600 border-orange-200/80',
    bullets: [
      'AI-powered business solutions.',
      'Workflow automation.',
      'Enquiry automation.',
      'Smart business processes.',
    ],
    detailedDesc:
      'We implement practical automation systems and intelligent AI solutions that eliminate repetitive manual workflows, accelerate customer inquiries, and let your team focus on high-value business growth.',
    whatIncludes: [
      'Workflow audit to identify high-friction bottlenecks and opportunities',
      'Intelligent lead qualification and customer enquiry response routing',
      'CRM, email, and internal task synchronization via webhooks & APIs',
      'Automated document processing and client onboarding workflows',
      'Custom conversational AI assistants tailored to your services',
    ],
    benefits: [
      'Immediate 24/7 responsiveness for prospective customer inquiries',
      'Dramatic reduction in manual administrative hours and human error',
      'Zero lost leads through automated follow-up sequences',
      'Streamlined, scalable business operations ready for expansion',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
]


export default function Services() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false)
  const [activeServiceModal, setActiveServiceModal] = useState(null)

  const [heroVisible, setHeroVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [servicesGridVisible, setServicesGridVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [whyVisible, setWhyVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [portfolioShortcutVisible, setPortfolioShortcutVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const heroRef = useRef(null)
  const servicesGridRef = useRef(null)
  const whyRef = useRef(null)
  const portfolioShortcutRef = useRef(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (e) => {
      setPrefersReducedMotion(e.matches)
      if (e.matches) {
        setHeroVisible(true)
        setServicesGridVisible(true)
        setWhyVisible(true)
        setPortfolioShortcutVisible(true)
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

    const gridObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setServicesGridVisible(true)
          gridObserver.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    const whyObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWhyVisible(true)
          whyObserver.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    const portfolioObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPortfolioShortcutVisible(true)
          portfolioObserver.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (heroRef.current) heroObserver.observe(heroRef.current)
    if (servicesGridRef.current) gridObserver.observe(servicesGridRef.current)
    if (whyRef.current) whyObserver.observe(whyRef.current)
    if (portfolioShortcutRef.current) portfolioObserver.observe(portfolioShortcutRef.current)

    return () => {
      heroObserver.disconnect()
      gridObserver.disconnect()
      whyObserver.disconnect()
      portfolioObserver.disconnect()
    }
  }, [prefersReducedMotion])

  // Manage body scroll and Escape key for Service Details Modal
  useEffect(() => {
    if (activeServiceModal) {
      document.body.style.overflow = 'hidden'
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          setActiveServiceModal(null)
        }
      }
      window.addEventListener('keydown', handleKeyDown)
      return () => {
        document.body.style.overflow = 'unset'
        window.removeEventListener('keydown', handleKeyDown)
      }
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [activeServiceModal])

  const handleContactNavigation = () => {
    setActiveServiceModal(null)
    window.location.hash = '#contact'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const handlePortfolioNavigation = () => {
    window.location.hash = '#/portfolio'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  // Deep-link to service from URL hash or param
  useEffect(() => {
    const handleServiceDeepLink = () => {
      const hash = window.location.hash.toLowerCase()
      if (hash.includes('service-') || hash.includes('/services#')) {
        const matched = servicesList.find((s) => hash.includes(s.id))
        if (matched) {
          const elem = document.getElementById(`service-${matched.id}`)
          if (elem) {
            elem.scrollIntoView({ behavior: 'smooth', block: 'center' })
          }
          setActiveServiceModal(matched)
        }
      }
    }

    handleServiceDeepLink()
    window.addEventListener('hashchange', handleServiceDeepLink)
    return () => window.removeEventListener('hashchange', handleServiceDeepLink)
  }, [])

  
  // Section 3: Why Our Services Matter blocks
  const whyPoints = [
    {
      title: 'Business-Focused Strategy',
      description: 'Solutions designed around your business goals.',
      icon: (
        <svg className="w-6 h-6 text-[#D97706]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: 'Creative Approach',
      description: 'Thoughtful designs and ideas that make your brand stand out.',
      icon: (
        <svg className="w-6 h-6 text-[#2563EB]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      title: 'Reliable Execution',
      description: 'A quality-focused approach from planning to delivery.',
      icon: (
        <svg className="w-6 h-6 text-[#0D9488]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ),
    },
    {
      title: 'Continuous Improvement',
      description: 'Digital solutions that can evolve with your business.',
      icon: (
        <svg className="w-6 h-6 text-[#7C3AED]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
  ]

  return (
    <div className="relative min-h-screen text-slate-900 overflow-x-clip bg-[#FFFFFF]">
      {/* Reused Floating Liquid Glass Header with Active Underline for Services */}
      <Header onOpenQuote={() => setIsQuoteModalOpen(true)} activePage="services" />

      <main id="main-content">
        {/* ====================================================================
            SECTION 1 — SERVICES HERO
            Pure white background (#FFFFFF), center-aligned content, elegant typography
            ==================================================================== */}
        <section
          id="services-hero"
          ref={heroRef}
          aria-labelledby="services-hero-heading"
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
                  WHAT WE DO
                </span>
              </div>

              {/* Main Heading */}
              <h1
                id="services-hero-heading"
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-[#0F172A] tracking-tight leading-[1.14] mb-6 max-w-3xl"
              >
                Digital Solutions That Help Your Business{' '}
                <span className="text-[#2563EB]">Grow.</span>
              </h1>

              {/* Supporting Description */}
              <p
                className={`text-base sm:text-lg lg:text-xl text-[#64748B] leading-relaxed font-sans max-w-2xl mx-auto transition-all duration-700 ease-out delay-150 ${
                  heroVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                From building your online presence to strengthening your digital strategy, we provide creative and practical solutions that help businesses connect with their audience and grow with confidence.
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 2 — OUR SERVICES (SIX SERVICE BOXES)
            Soft Pastel Background (#F2F5FF), 3 cols x 2 rows, pure white cards (#FFFFFF)
            ==================================================================== */}
        <section
          id="services-grid"
          ref={servicesGridRef}
          aria-labelledby="services-grid-heading"
          className="relative w-full py-24 sm:py-32 lg:py-36 overflow-hidden"
          style={{ backgroundColor: '#F2F5FF' }}
        >
          <div className="content-container">
            {/* Section Header */}
            <div
              className={`max-w-3xl mx-auto text-center mb-16 sm:mb-20 transition-all duration-700 ease-out ${
                servicesGridVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Small Label Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100/70 border border-purple-200/80 shadow-sm mb-4">
                <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#7C3AED] font-heading">
                  OUR SERVICES
                </span>
              </div>

              {/* Heading */}
              <h2
                id="services-grid-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#0F172A] tracking-tight leading-[1.18] mb-4"
              >
                Everything Your Business Needs to Grow Digitally.
              </h2>

              {/* Description */}
              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed font-sans max-w-2xl mx-auto">
                Explore our range of digital services designed to improve your online presence, connect with your audience and support your business goals.
              </p>
            </div>

            {/* Grid of Six Equal-Sized White Service Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
              {servicesList.map((service, index) => {
                const delay = prefersReducedMotion ? 0 : (index + 1) * 100
                return (
                  <article
                    key={service.id}
                    id={`service-${service.id}`}
                    onClick={() => setActiveServiceModal(service)}
                    tabIndex={0}
                    role="button"
                    aria-label={`View details for ${service.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActiveServiceModal(service)
                      }
                    }}
                    className={`group relative rounded-3xl p-7 sm:p-8 border border-slate-200/90 hover:border-blue-400/50 shadow-[0_4px_20px_rgba(15,23,42,0.04)] hover:shadow-[0_16px_36px_rgba(15,23,42,0.08)] hover:-translate-y-1.5 transition-all duration-300 ease-out flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 ${
                      servicesGridVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
                    style={{
                      backgroundColor: '#FFFFFF',
                      transitionDelay: `${delay}ms`,
                    }}
                  >
                    <div>
                      {/* Top Bar: Icon Badge + Brand Accent */}
                      <div className="flex items-center justify-between mb-6">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-sm transition-transform duration-300 group-hover:scale-110 ${service.iconBadgeBg}`}
                        >
                          {service.icon}
                        </div>
                        <span className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase">
                          0{index + 1}
                        </span>
                      </div>

                      {/* Service Title */}
                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#0F172A] tracking-tight leading-snug mb-5 group-hover:text-blue-600 transition-colors">
                        {service.title}
                      </h3>

                      {/* Four Exact Bullet Points */}
                      <ul className="space-y-2.5 mb-8">
                        {service.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-[#475569] font-sans leading-relaxed">
                            <span className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${service.accentBg}`} />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom Indicator: Explore Service */}
                    <div className="pt-4 border-t border-slate-100 mt-auto flex items-center justify-between">
                      <span className="text-sm font-bold font-heading text-[#0F172A] group-hover:text-blue-600 transition-colors">
                        Explore Service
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
          </div>
        </section>

        {/* ====================================================================
            SECTION 3 — WHY OUR SERVICES MATTER
            Warm Ivory / Cream background (#FFF9E6), 4 aligned content blocks
            ==================================================================== */}
        <section
          id="why-services-matter"
          ref={whyRef}
          aria-labelledby="why-services-heading"
          className="relative w-full py-24 sm:py-32 lg:py-36 overflow-hidden"
          style={{ backgroundColor: '#FFF9E6' }}
        >
          <div className="content-container">
            {/* Centered Section Header */}
            <div
              className={`max-w-3xl mx-auto text-center mb-16 sm:mb-20 transition-all duration-700 ease-out ${
                whyVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Small Label Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE5A3]/60 border border-amber-300/60 shadow-sm mb-4">
                <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#B45309] font-heading">
                  WHY EXPERIO
                </span>
              </div>

              {/* Main Heading */}
              <h2
                id="why-services-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#0F172A] tracking-tight leading-[1.18] mb-4"
              >
                More Than Services. A Smarter Way to Grow.
              </h2>

              {/* Supporting Description */}
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-sans max-w-2xl mx-auto">
                We combine creativity, technology and practical digital strategies to help businesses build meaningful online experiences.
              </p>
            </div>

            {/* Four Aligned Content Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
              {whyPoints.map((item, index) => {
                const delay = prefersReducedMotion ? 0 : (index + 1) * 120
                return (
                  <div
                    key={item.title}
                    className={`group relative rounded-2xl bg-white/90 backdrop-blur-sm p-7 border border-amber-200/70 shadow-[0_4px_20px_rgba(217,119,6,0.04)] hover:shadow-[0_12px_28px_rgba(217,119,6,0.08)] hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col justify-between ${
                      whyVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
                    style={{
                      transitionDelay: `${delay}ms`,
                    }}
                  >
                    <div>
                      {/* Icon Container */}
                      <div className="w-12 h-12 rounded-xl bg-amber-50/80 border border-amber-200/60 flex items-center justify-center mb-5 shadow-sm transition-transform duration-300 group-hover:scale-110">
                        {item.icon}
                      </div>

                      {/* Title */}
                      <h3 className="text-lg sm:text-xl font-bold font-heading text-[#0F172A] mb-3 leading-snug">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm sm:text-base text-[#64748B] font-sans leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Subtle Bottom Accent Indicator */}
                    <div className="pt-6 mt-6 border-t border-amber-100 flex items-center gap-2 text-xs font-semibold text-amber-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
                      <span>Built for Impact</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 4 — PORTFOLIO SHORTCUT
            Soft Mint Pastel Background (#EAF7F2), center-aligned, black CTA button
            ==================================================================== */}
        <section
          id="services-portfolio-shortcut"
          ref={portfolioShortcutRef}
          aria-labelledby="services-portfolio-heading"
          className="relative w-full py-20 sm:py-28 lg:py-32 overflow-hidden text-center"
          style={{ backgroundColor: '#EAF7F2' }}
        >
          <div className="content-container text-center">
            <div
              className={`max-w-3xl mx-auto flex flex-col items-center transition-all duration-700 ease-out ${
                portfolioShortcutVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Small Label Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100/80 border border-teal-200/80 shadow-sm mb-4">
                <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488] font-heading">
                  OUR WORK
                </span>
              </div>

              {/* Main Heading */}
              <h2
                id="services-portfolio-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#0F172A] tracking-tight leading-[1.18] mb-4"
              >
                See What We Can Create Together.
              </h2>

              {/* Supporting Description */}
              <p
                className={`text-base sm:text-lg text-[#334155] leading-relaxed font-sans max-w-2xl mx-auto mb-8 transition-all duration-700 ease-out delay-150 ${
                  portfolioShortcutVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                Explore our selected projects and discover how thoughtful design, creative ideas and technology come together to create meaningful digital experiences.
              </p>

              {/* Portfolio Shortcut Button */}
              <button
                type="button"
                onClick={handlePortfolioNavigation}
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#111111] hover:bg-black text-white font-heading font-bold text-base tracking-wide shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#111111] focus:ring-offset-2 focus:ring-offset-[#EAF7F2]"
              >
                <span>Explore Our Portfolio</span>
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

      {/* ====================================================================
          MODAL: INTERACTIVE SERVICE DETAILS POPUP
          Full details for clicked service with close, Escape support, and Contact Us button
          ==================================================================== */}
      {activeServiceModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveServiceModal(null)
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border border-slate-100 flex flex-col justify-between">
            {/* Modal Header */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-sm shrink-0 ${activeServiceModal.iconBadgeBg}`}
                  >
                    {activeServiceModal.icon}
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold tracking-widest uppercase text-blue-600">
                      SERVICE OVERVIEW
                    </span>
                    <h3 id="service-modal-title" className="text-2xl sm:text-3xl font-extrabold font-heading text-[#0F172A] leading-tight">
                      {activeServiceModal.title}
                    </h3>
                  </div>
                </div>

                {/* Close (X) Button */}
                <button
                  type="button"
                  onClick={() => setActiveServiceModal(null)}
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
                  aria-label="Close service details"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Detailed Service Description */}
              <p className="text-base sm:text-lg text-[#475569] font-sans leading-relaxed mb-8">
                {activeServiceModal.detailedDesc}
              </p>

              {/* Two Detailed Information Blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {/* What This Service Includes */}
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                  <h4 className="text-xs font-bold font-mono tracking-widest text-slate-700 uppercase mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600" />
                    <span>WHAT IT INCLUDES</span>
                  </h4>
                  <ul className="space-y-2">
                    {activeServiceModal.whatIncludes.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#475569] leading-snug">
                        <svg className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Benefits */}
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                  <h4 className="text-xs font-bold font-mono tracking-widest text-slate-700 uppercase mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                    <span>KEY BENEFITS</span>
                  </h4>
                  <ul className="space-y-2">
                    {activeServiceModal.benefits.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#475569] leading-snug">
                        <svg className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-slate-500 font-sans text-center sm:text-left">
                Ready to take your business to the next level?
              </span>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setActiveServiceModal(null)}
                  className="flex-1 sm:flex-initial px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-heading font-bold text-sm transition-colors"
                >
                  Close
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveServiceModal(null)
                    handleContactNavigation()
                  }}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#111111] hover:bg-black text-white font-heading font-bold text-sm tracking-wide shadow-lg hover:shadow-xl transition-all"
                >
                  <span>Contact Us</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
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
