import React, { useState, useRef, useEffect } from 'react'
import heroMarketing3D from '../assets/images/hero-marketing-3d.jpg'

export default function HeroIllustration() {
  const containerRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return false
  })

  // Synchronize reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  // Smooth pointer tracking for subtle 3D perspective tilt
  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    // Controlled micro-tilt (max 4.5deg) to ensure zero edge clipping
    const rotateY = ((x - centerX) / centerX) * 4.5
    const rotateX = -((y - centerY) / centerY) * 3.5

    setTilt({ x: rotateX, y: rotateY })
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setTilt({ x: 0, y: 0 })
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[560px] lg:max-w-[600px] xl:max-w-[650px] aspect-[1/0.92] flex items-center justify-center select-none perspective-[1200px]"
      aria-label="Experio 3D Growth Analytics Showcase"
    >
      {/* ====================================================================
          LAYER 1 – BACKGROUND: AMBIENT ATMOSPHERE & LIQUID GLASS CURVES
          ==================================================================== */}
      {/* Organic Asymmetrical Atmosphere Glow */}
      <div
        className="absolute inset-0 rounded-[44px] pointer-events-none transition-all duration-700"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(224, 231, 255, 0.45) 0%, rgba(243, 232, 255, 0.3) 50%, transparent 75%)',
          filter: 'blur(30px)',
          transform: isHovered ? 'scale(1.04)' : 'scale(1)',
        }}
      />

      {/* Luminous Core Light Diffusion */}
      <div
        className="absolute w-[80%] h-[80%] rounded-full pointer-events-none transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle, rgba(147, 197, 253, 0.4) 0%, rgba(192, 132, 252, 0.3) 45%, transparent 70%)',
          filter: 'blur(50px)',
          opacity: isHovered ? 0.95 : 0.75,
        }}
      />

      {/* Subtle Background Orbit Ring Accent */}
      <div
        className="absolute w-[92%] h-[92%] rounded-full border border-blue-200/40 pointer-events-none animate-spin"
        style={{
          animationDuration: '60s',
          animationTimingFunction: 'linear',
          borderStyle: 'dashed',
          borderDasharray: '6 12',
        }}
      />

      {/* ====================================================================
          LAYER 2 – MAIN VISUAL: 3D DIGITAL MARKETING AGENCY COMPOSITION
          No black background, seamless light integration, smooth floating hover elevation
          ==================================================================== */}
      <div className="relative z-10 w-full h-full max-w-[540px] max-h-[500px] flex items-center justify-center">
        <div
          className="relative w-full h-full flex items-center justify-center transition-all duration-500 ease-out"
          style={{
            transform: prefersReducedMotion
              ? 'none'
              : isHovered
              ? `perspective(1000px) rotateX(${tilt.x * 0.4}deg) rotateY(${tilt.y * 0.4}deg) translateY(-8px) scale(1.025)`
              : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)',
          }}
        >
          <img
            src={heroMarketing3D}
            alt="Experio 3D Digital Marketing Ecosystem with Growth Analytics, SEO Metrics, Social Media Interfaces, and UI/UX Design Cards"
            className="w-full h-auto max-h-[480px] object-contain rounded-2xl sm:rounded-3xl transition-all duration-500 ease-out select-none"
            style={{
              filter: isHovered && !prefersReducedMotion
                ? 'drop-shadow(0 20px 35px rgba(37, 99, 235, 0.16))'
                : 'drop-shadow(0 8px 24px rgba(37, 99, 235, 0.08))',
            }}
            loading="eager"
            decoding="async"
          />
        </div>
      </div>

      {/* Realistic Multi-Tier Floor Shadow below 3D Base */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[70%] h-6 bg-gradient-to-r from-blue-500/15 via-purple-500/20 to-blue-400/15 blur-xl rounded-full pointer-events-none animate-pulse-soft" />

      {/* ====================================================================
          LAYER 3 – FLOATING DECORATIONS & LIVE ANALYTICS INDICATORS
          ==================================================================== */}

      {/* Floating Glass Pill (Top-Left): Real-Time ROI */}
      <div
        className="absolute top-2 left-2 sm:left-4 z-20 pointer-events-none animate-float-slow transition-transform duration-500 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-xl border border-white/90 shadow-[0_10px_28px_-6px_rgba(37,99,235,0.2)]"
        style={{
          transform: prefersReducedMotion
            ? 'none'
            : `translate3d(${tilt.y * -1.6}px, ${tilt.x * -1.6}px, 20px)`,
        }}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="text-[11px] font-bold text-slate-800 tracking-tight font-heading">
          Real-Time ROI <span className="text-blue-600 font-extrabold">+340%</span>
        </span>
      </div>

      {/* Floating Glass Badge (Top-Right): Verified Performance */}
      <div
        className="absolute top-8 right-2 sm:right-5 z-20 pointer-events-none animate-float-reverse transition-transform duration-500 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-xl border border-white/90 shadow-[0_10px_25px_-5px_rgba(124,58,237,0.16)]"
        style={{
          transform: prefersReducedMotion
            ? 'none'
            : `translate3d(${tilt.y * -2}px, ${tilt.x * -2}px, 25px)`,
        }}
      >
        <div className="w-4 h-4 rounded-full bg-gradient-brand flex items-center justify-center text-white text-[9px] font-bold shadow-sm">
          ✓
        </div>
        <span className="text-[11px] font-bold text-slate-800 font-heading">
          Verified Performance
        </span>
      </div>

      {/* Floating Glass Orb with Specular Highlight (Bottom-Left) */}
      <div
        className="absolute bottom-8 left-1 sm:left-3 z-20 w-11 h-11 rounded-full pointer-events-none animate-float hidden sm:block shadow-[0_8px_24px_rgba(124,58,237,0.22)]"
        style={{
          background:
            'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(192, 132, 252, 0.35) 50%, rgba(56, 189, 248, 0.4) 100%)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.95)',
          transform: prefersReducedMotion
            ? 'none'
            : `translate3d(${tilt.y * -1.4}px, ${tilt.x * -1.4}px, 15px)`,
        }}
      >
        <div className="w-3.5 h-3.5 rounded-full bg-white/80 absolute top-1.5 left-2 blur-[1px]" />
      </div>

      {/* ====================================================================
          LAYER 4 – VISUAL ACCENTS & SPECULAR CAUSTICS
          ==================================================================== */}
      {/* Light Reflection Glint on Top-Right Glass Arch */}
      <div
        className="absolute top-1/4 right-8 w-2 h-2 rounded-full bg-white shadow-[0_0_12px_3px_rgba(255,255,255,0.9)] pointer-events-none animate-pulse-soft"
      />
    </div>
  )
}
