import React from 'react'
import HeroIllustration from './HeroIllustration'

export default function Hero({ onExploreServices, onContactUs }) {
  const handleContactClick = () => {
    if (onContactUs) {
      onContactUs()
    } else {
      window.location.hash = '#contact'
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }
  const stats = [
    {
      value: '5K+',
      label: 'Happy Clients',
      icon: (
        <svg className="w-5 h-5 text-blue-600 transition-transform group-hover/stat:scale-110 duration-300" fill="currentColor" viewBox="0 0 20 20">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v1h8v-1zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 16v-1a4 4 0 00-2.42-3.68A4.978 4.978 0 0115 13a4.98 4.98 0 011 3zM4 16v-1a4 4 0 012.42-3.68A4.978 4.978 0 005 13a4.98 4.98 0 00-1 3z" />
        </svg>
      ),
    },
    {
      value: '250%',
      label: 'Avg. Growth',
      icon: (
        <svg className="w-5 h-5 text-blue-600 transition-transform group-hover/stat:scale-110 duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
    {
      value: '4.9/5',
      label: 'Client Rating',
      icon: (
        <svg className="w-5 h-5 text-blue-600 transition-transform group-hover/stat:scale-110 duration-300" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ),
    },
  ]

  return (
    <section className="relative w-full pt-6 sm:pt-10 lg:pt-14 pb-14 sm:pb-20 lg:pb-24 overflow-visible bg-[#FFFFFF]">
      <div className="content-container">
        {/* Balanced Two-Column Hero Composition (Desktop: Left ~52%, Right ~48%) */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-8 xl:gap-12">
          {/* ====================================================================
              LEFT COLUMN: HERO CONTENT (52% on Desktop)
              ==================================================================== */}
          <div className="w-full lg:w-[52%] max-w-[620px] lg:max-w-none flex flex-col items-center text-center sm:items-start sm:text-left z-10">
            {/* 1. Small Pill Badge */}
            <div className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 text-blue-600 text-xs sm:text-[13px] font-semibold tracking-wide shadow-sm hover:shadow hover:bg-blue-100/60 transition-all select-none mb-5 sm:mb-6">
              <svg className="w-4 h-4 text-blue-600 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              <span>Digital Marketing Agency</span>
            </div>

            {/* 2. Main Heading with Blue-Purple Gradient on "Experio" and Tapered Underline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] xl:text-[64px] font-extrabold text-slate-900 font-heading leading-[1.1] sm:leading-[1.08] tracking-[-0.03em] mb-5 sm:mb-6">
              Grow Your Business <br />
              with{' '}
              <span className="relative inline-block">
                <span className="gradient-text font-black">Experio</span>
                {/* Tapered Gradient Swoosh Underline */}
                <svg
                  className="absolute -bottom-2 sm:-bottom-2.5 left-0 w-full h-3 sm:h-3.5 overflow-visible"
                  viewBox="0 0 180 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 2 8 C 50 14, 125 14, 178 3"
                    stroke="url(#hero-swoosh-gradient)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="hero-swoosh-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2563EB" />
                      <stop offset="60%" stopColor="#7C3AED" />
                      <stop offset="100%" stopColor="#C084FC" stopOpacity="0.15" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            {/* 3. Description Copy */}
            <p className="text-slate-600 text-base sm:text-lg lg:text-[18px] leading-[1.68] max-w-[490px] mx-auto sm:mx-0 font-normal mb-8 sm:mb-9">
              We craft data-driven digital marketing strategies to boost your brand, attract more customers and drive real growth.
            </p>

            {/* 4. Action CTAs with Advanced Hover Lift & Arrow Motion */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-5 mb-10 sm:mb-12 w-full sm:w-auto">
              {/* Primary CTA */}
              <button
                type="button"
                onClick={onExploreServices}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-brand hover:bg-gradient-brand-hover shadow-[0_6px_22px_0_rgba(37,99,235,0.38)] hover:shadow-[0_12px_28px_0_rgba(37,99,235,0.48)] hover:-translate-y-1 active:translate-y-0 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span>Explore Our Services</span>
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>

              {/* Secondary CTA: Contact Us */}
              <button
                type="button"
                onClick={handleContactClick}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-slate-300 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {/* Minimal Message / Contact Icon */}
                <svg
                  className="w-4 h-4 text-slate-500 group-hover:text-blue-600 transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <span>Contact Us</span>
              </button>
            </div>

            {/* 5. Statistics Showcase with Hover Reaction */}
            <div className="w-full pt-5 sm:pt-6 border-t border-slate-200/80">
              <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-nowrap sm:items-center sm:justify-start sm:gap-8 lg:gap-10">
                {stats.map((item, index) => (
                  <React.Fragment key={item.label}>
                    <div className="group/stat flex flex-col sm:flex-row items-center text-center sm:text-left gap-1.5 sm:gap-3 cursor-default transition-transform hover:-translate-y-0.5 duration-200">
                      {/* Icon */}
                      <div className="shrink-0 p-1">
                        {item.icon}
                      </div>
                      {/* Value & Label */}
                      <div>
                        <div className="text-xl sm:text-2xl font-black text-slate-900 font-heading leading-tight tracking-tight group-hover/stat:text-blue-600 transition-colors">
                          {item.value}
                        </div>
                        <div className="text-xs sm:text-[13px] text-slate-500 font-medium whitespace-nowrap">
                          {item.label}
                        </div>
                      </div>
                    </div>

                    {/* Vertical Divider */}
                    {index < stats.length - 1 && (
                      <div className="hidden sm:block w-[1px] h-9 bg-slate-200/90 shrink-0" aria-hidden="true" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* ====================================================================
              RIGHT COLUMN: 3D MARKETING ILLUSTRATION (48% on Desktop)
              ==================================================================== */}
          <div className="w-full lg:w-[48%] relative flex items-center justify-center lg:justify-end mt-4 lg:mt-0">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  )
}
