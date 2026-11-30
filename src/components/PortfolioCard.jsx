import React from 'react'

/**
 * Coordinated Color Theme configurations for the 4 SaaS project cards
 */
const CARD_THEMES = {
  bluePurple: {
    surfaceBg: 'bg-gradient-to-br from-white/95 via-[#EEF4FF]/95 to-[#E0EBFF]/85',
    borderColor: 'border-blue-200/80',
    hoverBorder: 'group-hover:border-blue-400',
    badgeBg: 'bg-blue-100 text-blue-900 border-blue-200',
    badgeDot: 'bg-blue-600',
    hoverGlow: 'from-blue-600/20 via-indigo-600/15 to-transparent',
    cardShadow: 'shadow-[0_12px_32px_-6px_rgba(37,99,235,0.12)] hover:shadow-[0_20px_48px_-6px_rgba(37,99,235,0.24)]',
    ctaBg: 'group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:text-white',
    ctaBorder: 'border-blue-300/80 group-hover:border-transparent',
    ctaText: 'text-blue-700',
    accentGrad: 'from-blue-600 to-purple-600',
    tagBg: 'bg-blue-100/70 text-blue-900 border-blue-200/80',
  },
  cyanBlue: {
    surfaceBg: 'bg-gradient-to-br from-white/95 via-[#ECFEFF]/95 to-[#CFFAFE]/80',
    borderColor: 'border-cyan-200/80',
    hoverBorder: 'group-hover:border-cyan-400',
    badgeBg: 'bg-cyan-100 text-cyan-900 border-cyan-200',
    badgeDot: 'bg-cyan-500',
    hoverGlow: 'from-cyan-500/20 via-blue-600/15 to-transparent',
    cardShadow: 'shadow-[0_12px_32px_-6px_rgba(6,182,212,0.12)] hover:shadow-[0_20px_48px_-6px_rgba(6,182,212,0.24)]',
    ctaBg: 'group-hover:bg-gradient-to-r group-hover:from-cyan-500 group-hover:to-blue-600 group-hover:text-white',
    ctaBorder: 'border-cyan-300/80 group-hover:border-transparent',
    ctaText: 'text-cyan-800',
    accentGrad: 'from-cyan-500 to-blue-600',
    tagBg: 'bg-cyan-100/70 text-cyan-900 border-cyan-200/80',
  },
  pinkViolet: {
    surfaceBg: 'bg-gradient-to-br from-white/95 via-[#FDF2F8]/95 to-[#FCE7F3]/80',
    borderColor: 'border-pink-200/80',
    hoverBorder: 'group-hover:border-pink-400',
    badgeBg: 'bg-pink-100 text-pink-900 border-pink-200',
    badgeDot: 'bg-pink-500',
    hoverGlow: 'from-pink-500/20 via-purple-600/15 to-transparent',
    cardShadow: 'shadow-[0_12px_32px_-6px_rgba(236,72,153,0.12)] hover:shadow-[0_20px_48px_-6px_rgba(236,72,153,0.24)]',
    ctaBg: 'group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-purple-600 group-hover:text-white',
    ctaBorder: 'border-pink-300/80 group-hover:border-transparent',
    ctaText: 'text-pink-800',
    accentGrad: 'from-pink-500 to-purple-600',
    tagBg: 'bg-pink-100/70 text-pink-900 border-pink-200/80',
  },
  coralEmerald: {
    surfaceBg: 'bg-gradient-to-br from-white/95 via-[#FFF7ED]/95 to-[#FFEDD5]/80',
    borderColor: 'border-orange-200/80',
    hoverBorder: 'group-hover:border-orange-400',
    badgeBg: 'bg-orange-100 text-orange-900 border-orange-200',
    badgeDot: 'bg-orange-500',
    hoverGlow: 'from-orange-500/20 via-amber-600/15 to-transparent',
    cardShadow: 'shadow-[0_12px_32px_-6px_rgba(249,115,22,0.12)] hover:shadow-[0_20px_48px_-6px_rgba(249,115,22,0.24)]',
    ctaBg: 'group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white',
    ctaBorder: 'border-orange-300/80 group-hover:border-transparent',
    ctaText: 'text-orange-800',
    accentGrad: 'from-orange-500 to-amber-500',
    tagBg: 'bg-orange-100/70 text-orange-900 border-orange-200/80',
  },
}

export default function PortfolioCard({
  category,
  title,
  description,
  tags = [],
  themeKey = 'bluePurple',
  className = '',
  previewMockup,
  onViewProject,
}) {
  const theme = CARD_THEMES[themeKey] || CARD_THEMES.bluePurple

  return (
    <article
      className={`group relative rounded-3xl ${theme.surfaceBg} backdrop-blur-2xl border ${theme.borderColor} p-5 sm:p-6 transition-all duration-500 hover:-translate-y-2 flex flex-col h-full overflow-hidden ${theme.cardShadow} ${theme.hoverBorder} ${className}`}
    >
      {/* Dynamic Ambient Color Mesh Glow on Hover */}
      <div
        className={`absolute -inset-px rounded-3xl bg-gradient-to-br ${theme.hoverGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10`}
      />

      {/* ====================================================================
          1. PROJECT PREVIEW IMAGE (Identical Height & Aspect Ratio)
          ==================================================================== */}
      <div className="relative w-full h-[190px] sm:h-[210px] rounded-2xl overflow-hidden mb-4 transition-transform duration-500 ease-out group-hover:scale-[1.02] flex-shrink-0">
        {previewMockup}
      </div>

      {/* ====================================================================
          2. PROJECT CATEGORY
          ==================================================================== */}
      <div className="mb-2.5">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider border shadow-sm whitespace-nowrap ${theme.badgeBg}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${theme.badgeDot}`} />
          <span>{category}</span>
        </span>
      </div>

      {/* ====================================================================
          3. PROJECT TITLE (Consistent 2-Line Height Across All 4 Cards)
          ==================================================================== */}
      <h3 className="text-base sm:text-lg font-bold font-heading text-slate-900 group-hover:text-slate-950 transition-colors leading-snug line-clamp-2 h-[52px] sm:h-[56px] overflow-hidden mb-2">
        {title}
      </h3>

      {/* ====================================================================
          4. SHORT DESCRIPTION (Consistent 3-Line Height Across All 4 Cards)
          ==================================================================== */}
      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans line-clamp-3 h-[60px] sm:h-[64px] overflow-hidden mb-3">
        {description}
      </p>

      {/* Compact Capability Tags */}
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-md border transition-colors ${theme.tagBg}`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* ====================================================================
          5. VIEW PROJECT CTA (Pinned to Card Bottom via mt-auto)
          ==================================================================== */}
      <div className="mt-auto pt-3 border-t border-slate-200/70">
        <button
          type="button"
          onClick={onViewProject}
          className={`w-full relative inline-flex items-center justify-between px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 border bg-white/90 shadow-sm ${theme.ctaBorder} ${theme.ctaText} ${theme.ctaBg}`}
          aria-label={`View ${title} case study`}
        >
          <span>View Project</span>
          <svg
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </article>
  )
}
