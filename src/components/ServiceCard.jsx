import React from 'react'

/**
 * Multi-color pastel theme configuration for each service card
 */
const CARD_COLOR_THEMES = {
  cream: {
    bg: 'bg-[#FFF1D6]',
    border: 'border-[#F5E5C8]',
    borderHover: 'group-hover:border-[#E8D4B0]',
    accent: 'text-[#D97706]',
    tagBg: 'bg-[#FFE5B5]/65 text-[#78350F] border-[#F5E5C8]',
    pillIcon: 'text-[#D97706]',
    numColor: 'text-[#D97706]/75',
    ctaHover: 'group-hover:text-[#D97706]',
    ctaArrow: 'text-[#D97706]',
    ctaUnderline: 'group-hover:decoration-[#D97706]',
  },
  blue: {
    bg: 'bg-[#E8F1FF]',
    border: 'border-[#D2E3FC]',
    borderHover: 'group-hover:border-[#B8D5FA]',
    accent: 'text-[#2563EB]',
    tagBg: 'bg-[#DBEAFE]/80 text-[#1E40AF] border-[#BFDBFE]',
    pillIcon: 'text-[#2563EB]',
    numColor: 'text-[#2563EB]/75',
    ctaHover: 'group-hover:text-[#2563EB]',
    ctaArrow: 'text-[#2563EB]',
    ctaUnderline: 'group-hover:decoration-[#2563EB]',
  },
  lavender: {
    bg: 'bg-[#EDE9FE]',
    border: 'border-[#DDD6FE]',
    borderHover: 'group-hover:border-[#C4B5FD]',
    accent: 'text-[#7C3AED]',
    tagBg: 'bg-[#E9D5FF]/80 text-[#5B21B6] border-[#DDD6FE]',
    pillIcon: 'text-[#7C3AED]',
    numColor: 'text-[#7C3AED]/75',
    ctaHover: 'group-hover:text-[#7C3AED]',
    ctaArrow: 'text-[#7C3AED]',
    ctaUnderline: 'group-hover:decoration-[#7C3AED]',
  },
  pink: {
    bg: 'bg-[#FCE7F3]',
    border: 'border-[#FBCFE8]',
    borderHover: 'group-hover:border-[#F9A8D4]',
    accent: 'text-[#DB2777]',
    tagBg: 'bg-[#FCE7F3] text-[#9D174D] border-[#FBCFE8]',
    pillIcon: 'text-[#DB2777]',
    numColor: 'text-[#DB2777]/75',
    ctaHover: 'group-hover:text-[#DB2777]',
    ctaArrow: 'text-[#DB2777]',
    ctaUnderline: 'group-hover:decoration-[#DB2777]',
  },
  mint: {
    bg: 'bg-[#E0F7F1]',
    border: 'border-[#BEE9DF]',
    borderHover: 'group-hover:border-[#98D8C9]',
    accent: 'text-[#0D9488]',
    tagBg: 'bg-[#CCFBF1]/80 text-[#115E59] border-[#99F6E4]',
    pillIcon: 'text-[#0D9488]',
    numColor: 'text-[#0D9488]/75',
    ctaHover: 'group-hover:text-[#0D9488]',
    ctaArrow: 'text-[#0D9488]',
    ctaUnderline: 'group-hover:decoration-[#0D9488]',
  },
  peach: {
    bg: 'bg-[#FFF0E5]',
    border: 'border-[#FED7AA]',
    borderHover: 'group-hover:border-[#FDBA74]',
    accent: 'text-[#EA580C]',
    tagBg: 'bg-[#FFEDD5]/85 text-[#9A3412] border-[#FED7AA]',
    pillIcon: 'text-[#EA580C]',
    numColor: 'text-[#EA580C]/75',
    ctaHover: 'group-hover:text-[#EA580C]',
    ctaArrow: 'text-[#EA580C]',
    ctaUnderline: 'group-hover:decoration-[#EA580C]',
  },
}

export default function ServiceCard({
  number,
  category,
  title,
  description,
  deliverables = [],
  colorTheme = 'cream',
  geometricGraphic,
  icon,
  onSelectService,
  className = '',
}) {
  const theme = CARD_COLOR_THEMES[colorTheme] || CARD_COLOR_THEMES.cream

  return (
    <article
      className={`group relative rounded-3xl ${theme.bg} border ${theme.border} ${theme.borderHover} p-7 sm:p-8 lg:p-9 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_14px_30px_rgba(0,0,0,0.06)] h-full overflow-hidden ${className}`}
    >
      {/* Subtle Pastel Geometric Art Watermark */}
      {geometricGraphic && (
        <div className="absolute -right-4 sm:right-2 top-1/2 -translate-y-1/2 w-36 sm:w-44 md:w-48 h-36 sm:h-44 md:h-48 pointer-events-none transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-translate-y-[52%] opacity-85 select-none">
          {geometricGraphic}
        </div>
      )}

      {/* Main Content Layer */}
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          {/* Top Row: Category Pill Badge & Service Number */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] backdrop-blur-sm">
              {icon && <span className={theme.pillIcon}>{icon}</span>}
              <span className="text-xs font-semibold text-[#0F172A] font-heading tracking-wide">
                {category || 'Service'}
              </span>
            </div>

            {number && (
              <span className={`text-xs font-mono font-bold tracking-widest ${theme.numColor}`}>
                {number}
              </span>
            )}
          </div>

          {/* Service Title */}
          <h3 className={`text-xl sm:text-2xl font-bold font-heading text-[#0F172A] ${theme.ctaHover} transition-colors leading-snug mb-3`}>
            {title}
          </h3>

          {/* Description */}
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans mb-5 max-w-[85%] sm:max-w-[80%]">
            {description}
          </p>

          {/* Key Deliverables Pills */}
          {deliverables && deliverables.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 mb-6">
              {deliverables.map((item) => (
                <span
                  key={item}
                  className={`text-xs font-medium px-2.5 py-0.5 rounded-md border ${theme.tagBg}`}
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Bottom CTA Link */}
        <div className="pt-4 border-t border-slate-900/10 mt-auto">
          <button
            type="button"
            onClick={onSelectService}
            className={`inline-flex items-center gap-2 text-sm font-bold text-[#0F172A] ${theme.ctaHover} transition-colors group/btn pt-1`}
          >
            <span className={`underline decoration-transparent ${theme.ctaUnderline} underline-offset-4 transition-all`}>
              Learn More
            </span>
            <svg
              className={`w-4 h-4 ${theme.ctaArrow} transition-transform duration-300 group-hover:translate-x-1.5`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  )
}
