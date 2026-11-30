import React from 'react'

export default function PortfolioHeader() {
  return (
    <div className="relative mb-12 sm:mb-16 lg:mb-20">
      {/* Background ambient lighting behind header */}
      <div className="absolute -top-12 left-1/4 w-80 h-80 rounded-full bg-gradient-to-r from-blue-500/15 via-purple-500/15 to-cyan-400/15 blur-3xl pointer-events-none" />

      {/* Editorial Split Header Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
        {/* Left Column: Pill Label + Impactful Heading (Col 1 to 7) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Section Pill Label */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-indigo-200/80 shadow-[0_4px_16px_rgba(99,102,241,0.1)] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-950 font-heading">
              OUR PORTFOLIO
            </span>
          </div>

          {/* Main Heading with Blue-Purple Multi-Color Gradient Highlight */}
          <h2
            id="portfolio-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-slate-900 tracking-tight leading-[1.12]"
          >
            Turning Creative Ideas Into{' '}
            <span className="relative inline-block">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 font-extrabold">
                Digital Experiences
              </span>
              {/* Subtle decorative curved brush stroke underline */}
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-purple-400/50 pointer-events-none"
                viewBox="0 0 250 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 9C60 2 180 2 247 9"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* Right Column: Supporting Description (Col 8 to 12) */}
        <div className="lg:col-span-5 flex flex-col justify-end items-start lg:items-end lg:pl-4">
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl lg:text-right font-sans">
            Explore our selected projects and discover how we transform ideas into powerful digital solutions.
          </p>
        </div>
      </div>
    </div>
  )
}
