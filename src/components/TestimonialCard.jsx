import React from 'react'

export default function TestimonialCard({
  testimonial,
  direction = 'right',
}) {
  const {
    name,
    role,
    company,
    quote,
    impactMetric,
    rating = 5,
    tag,
    initials,
    accentColor = '#2563EB',
  } = testimonial

  return (
    <div
      className={`relative w-full max-w-4xl mx-auto rounded-3xl bg-white/85 backdrop-blur-2xl border border-white/95 p-6 sm:p-10 lg:p-12 shadow-[0_20px_60px_-15px_rgba(124,58,237,0.12)] transition-all duration-500 transform ${
        direction === 'right'
          ? 'animate-in fade-in slide-in-from-right-10 duration-500'
          : 'animate-in fade-in slide-in-from-left-10 duration-500'
      }`}
      style={{
        perspective: '1200px',
      }}
    >
      {/* Decorative Ambient Glass Highlights */}
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-gradient-to-br from-purple-400/10 via-pink-400/10 to-transparent blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-gradient-to-tr from-blue-400/10 via-cyan-400/10 to-transparent blur-2xl pointer-events-none" />

      {/* Card Header: Big Quote Icon & Impact Badge */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
        {/* Stylized Quotation Mark */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-100/80 text-purple-800 border border-purple-200">
            {tag}
          </span>
        </div>

        {/* Impact Metric & Rating Pill */}
        <div className="flex items-center gap-2">
          {impactMetric && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {impactMetric}
            </span>
          )}

          {/* 5-Star Rating Indicator */}
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-amber-500 text-xs">
            {[...Array(rating)].map((_, i) => (
              <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonial Quote Text */}
      <blockquote className="relative z-10 text-lg sm:text-xl lg:text-2xl text-slate-800 font-medium font-sans leading-relaxed tracking-tight mb-8">
        &ldquo;{quote}&rdquo;
      </blockquote>

      {/* Client Identity & Demo Label */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-100">
        <div className="flex items-center gap-3.5">
          {/* Avatar Placeholder with initials */}
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center font-heading font-bold text-sm text-white shadow-md border-2 border-white"
            style={{
              background: `linear-gradient(135deg, ${accentColor}, #7C3AED)`,
            }}
          >
            {initials}
          </div>

          <div>
            <div className="text-base sm:text-lg font-bold font-heading text-slate-900 leading-snug">
              {name}
            </div>
            <div className="text-xs sm:text-sm text-slate-500 font-sans">
              {role} • <span className="text-slate-700 font-semibold">{company}</span>
            </div>
          </div>
        </div>

        {/* Clear Demo Label Badge as instructed */}
        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 bg-slate-100/90 px-2.5 py-1 rounded-full border border-slate-200">
          Representative Case Feedback
        </span>
      </div>
    </div>
  )
}
