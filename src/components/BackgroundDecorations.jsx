import React from 'react'

export default function BackgroundDecorations() {
  return (
    <div
      className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* ======================================================================
          1. CONTINUOUS ATMOSPHERIC LIQUID GRADIENTS
          Connects smoothly from the top of the header down through the hero section
          ====================================================================== */}

      {/* Top Header Lavender & Sky-Blue Connecting Wash */}
      <div
        className="absolute top-0 inset-x-0 h-44 opacity-80"
        style={{
          background:
            'linear-gradient(90deg, rgba(237, 228, 255, 0.75) 0%, rgba(245, 240, 255, 0.4) 30%, rgba(240, 246, 255, 0.4) 65%, rgba(219, 234, 254, 0.75) 100%)',
        }}
      />

      {/* Top-Left Soft Lavender Glow Field */}
      <div
        className="absolute -top-[8%] -left-[8%] w-[58vw] h-[58vw] max-w-[750px] max-h-[750px] rounded-full blur-[95px] opacity-80 animate-pulse-soft"
        style={{
          background:
            'radial-gradient(circle, rgba(225, 205, 255, 0.8) 0%, rgba(238, 226, 255, 0.45) 45%, rgba(248, 245, 255, 0) 70%)',
        }}
      />

      {/* Top-Right Luminous Sky-Blue & Cyan Wash */}
      <div
        className="absolute -top-[6%] -right-[6%] w-[54vw] h-[54vw] max-w-[700px] max-h-[700px] rounded-full blur-[90px] opacity-85"
        style={{
          background:
            'radial-gradient(circle, rgba(186, 230, 253, 0.85) 0%, rgba(219, 234, 254, 0.45) 45%, rgba(240, 249, 255, 0) 70%)',
        }}
      />

      {/* Center Pearlescent Light Diffusion (Behind Headline) */}
      <div
        className="absolute top-[16%] left-[18%] w-[62vw] h-[55vw] max-w-[920px] max-h-[800px] rounded-full blur-[110px] opacity-90"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.95) 0%, rgba(248, 247, 255, 0.55) 50%, rgba(255, 255, 255, 0) 75%)',
        }}
      />

      {/* Right-Side Ambient Aura behind 3D Laptop */}
      <div
        className="absolute top-[22%] right-[4%] w-[48vw] h-[48vw] max-w-[640px] max-h-[640px] rounded-full blur-[85px] opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(199, 210, 254, 0.6) 0%, rgba(224, 231, 255, 0.3) 45%, transparent 70%)',
        }}
      />

      {/* Bottom-Left Electric Cyan & Sky-Blue Reflective Pool */}
      <div
        className="absolute -bottom-[14%] -left-[6%] w-[46vw] h-[46vw] max-w-[600px] max-h-[600px] rounded-full blur-[85px] opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(186, 230, 253, 0.75) 0%, rgba(224, 242, 254, 0.3) 48%, transparent 70%)',
        }}
      />

      {/* Bottom-Right Iridescent Purple/Lavender Ambient Flare */}
      <div
        className="absolute -bottom-[12%] -right-[8%] w-[52vw] h-[52vw] max-w-[680px] max-h-[680px] rounded-full blur-[95px] opacity-80"
        style={{
          background:
            'radial-gradient(circle, rgba(216, 180, 254, 0.75) 0%, rgba(233, 213, 255, 0.35) 45%, transparent 70%)',
        }}
      />

      {/* ======================================================================
          2. STRATEGIC BACKGROUND LINE DESIGN (PREMIUM VECTOR CONTOURS)
          Thin, flowing curved lines, subtle geometric patterns, gradient accents
          ====================================================================== */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
        viewBox="0 0 1920 960"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Blue-to-Purple Gradient Stroke for Main Contour */}
          <linearGradient id="line-gradient-hero" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.1" />
            <stop offset="25%" stopColor="#2563EB" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#7C3AED" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0.08" />
          </linearGradient>

          {/* Cyan-to-Blue Line for Upper Sweeps */}
          <linearGradient id="line-gradient-cyan" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#2563EB" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0.15" />
          </linearGradient>

          {/* Soft Lavender Subtle Line for Echo Contours */}
          <linearGradient id="line-gradient-soft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#E0E7FF" stopOpacity="0.05" />
          </linearGradient>

          {/* Glowing Radial Point Def */}
          <radialGradient id="glow-dot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Behind the Header: Delicate Horizontal Sinusoidal Wave */}
        <path
          d="M -100 45 C 320 20, 680 65, 1024 35 C 1360 8, 1680 50, 2020 30"
          stroke="url(#line-gradient-hero)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* 2. Hero Upper Flowing Wave: Passes behind the badge and heading */}
        <path
          d="M -80 230 C 260 180, 520 340, 920 280 C 1320 220, 1620 360, 2020 290"
          stroke="url(#line-gradient-cyan)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* 3. Parallel Secondary Echo Contour (Dotted / Dashed Flow) */}
        <path
          d="M -80 260 C 270 210, 530 370, 930 310 C 1330 250, 1630 390, 2020 320"
          stroke="url(#line-gradient-soft)"
          strokeWidth="1.25"
          strokeDasharray="4 8"
          strokeLinecap="round"
        />

        {/* 4. Behind Right Hero Illustration: Concentric Flowing Orbits */}
        <g transform="translate(1480, 480)">
          {/* Outer Elliptical Flow Ring */}
          <ellipse
            cx="0"
            cy="0"
            rx="380"
            ry="240"
            transform="rotate(-22)"
            stroke="url(#line-gradient-hero)"
            strokeWidth="1.5"
            strokeDasharray="8 14"
            className="opacity-75"
          />
          {/* Middle Concentric Orbit */}
          <ellipse
            cx="0"
            cy="0"
            rx="290"
            ry="180"
            transform="rotate(-22)"
            stroke="url(#line-gradient-cyan)"
            strokeWidth="1.25"
            className="opacity-60"
          />
          {/* Inner Caustic Ring */}
          <ellipse
            cx="0"
            cy="0"
            rx="190"
            ry="120"
            transform="rotate(-22)"
            stroke="url(#line-gradient-soft)"
            strokeWidth="1"
            className="opacity-50"
          />
          {/* Glowing Geometric Intersection Nodes */}
          <circle cx="280" cy="-60" r="3.5" fill="#2563EB" className="animate-pulse" />
          <circle cx="-250" cy="80" r="3" fill="#7C3AED" className="animate-pulse" />
          <circle cx="120" cy="160" r="2.5" fill="#38BDF8" />
        </g>

        {/* 5. Lower Section Transition Wave: Softly underlines the statistics */}
        <path
          d="M -50 780 C 380 710, 760 840, 1180 770 C 1580 700, 1780 810, 2020 750"
          stroke="url(#line-gradient-hero)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* 6. Subtle Geometric Grid Accent Ticks (Clean Architectural Details) */}
        <line x1="280" y1="120" x2="300" y2="120" stroke="#2563EB" strokeWidth="1.5" strokeOpacity="0.3" />
        <line x1="290" y1="110" x2="290" y2="130" stroke="#2563EB" strokeWidth="1.5" strokeOpacity="0.3" />
        <line x1="840" y1="180" x2="860" y2="180" stroke="#7C3AED" strokeWidth="1.5" strokeOpacity="0.25" />
        <line x1="850" y1="170" x2="850" y2="190" stroke="#7C3AED" strokeWidth="1.5" strokeOpacity="0.25" />
      </svg>

      {/* ======================================================================
          3. 3D LIQUID GLASS RIBBONS & REFRACTIVE ARCHES
          ====================================================================== */}

      {/* Sweeping 3D Liquid Glass Arch (Top Right behind Header & Laptop) */}
      <svg
        className="absolute top-0 right-0 w-[48vw] max-w-[680px] h-auto pointer-events-none drop-shadow-[0_20px_35px_rgba(59,130,246,0.12)] animate-float-slow"
        viewBox="0 0 600 600"
        fill="none"
      >
        <path
          d="M 600 0 C 420 90, 290 280, 390 520"
          stroke="url(#liquid-glass-main)"
          strokeWidth="75"
          strokeLinecap="round"
          className="opacity-45"
        />
        <path
          d="M 590 10 C 435 98, 310 282, 400 510"
          stroke="url(#liquid-glass-core)"
          strokeWidth="35"
          strokeLinecap="round"
          className="opacity-55"
        />
        <path
          d="M 600 25 C 445 110, 325 290, 410 495"
          stroke="url(#liquid-specular-light)"
          strokeWidth="5"
          strokeLinecap="round"
          className="opacity-80"
        />
        <defs>
          <linearGradient id="liquid-glass-main" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#C084FC" stopOpacity="0.4" />
            <stop offset="85%" stopColor="#E0E7FF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#A5B4FC" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="liquid-glass-core" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#E9D5FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="liquid-specular-light" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.85" />
          </linearGradient>
        </defs>
      </svg>

      {/* Left Edge Floating Iridescent 3D Glass Torus */}
      <div className="hidden sm:block absolute top-[26%] -left-[35px] lg:-left-[18px] w-32 sm:w-40 lg:w-48 h-32 sm:h-40 lg:h-48 pointer-events-none animate-float">
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_18px_36px_rgba(124,58,237,0.2)]" fill="none">
          <ellipse
            cx="100"
            cy="100"
            rx="85"
            ry="45"
            transform="rotate(-28 100 100)"
            stroke="url(#liquid-torus-glass)"
            strokeWidth="22"
            strokeLinecap="round"
            className="opacity-80"
          />
          <ellipse
            cx="98"
            cy="98"
            rx="83"
            ry="43"
            transform="rotate(-28 100 100)"
            stroke="url(#liquid-torus-specular)"
            strokeWidth="3.5"
            className="opacity-95"
          />
          <ellipse
            cx="102"
            cy="102"
            rx="87"
            ry="47"
            transform="rotate(-28 100 100)"
            stroke="rgba(255, 255, 255, 0.4)"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="liquid-torus-glass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.75" />
              <stop offset="35%" stopColor="#A855F7" stopOpacity="0.65" />
              <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#C084FC" stopOpacity="0.75" />
            </linearGradient>
            <linearGradient id="liquid-torus-specular" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.9" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Bottom-Right Curved Glass Ribbon / Petal */}
      <div className="absolute -bottom-8 right-0 w-48 sm:w-64 lg:w-88 h-48 sm:h-64 lg:h-88 pointer-events-none animate-float-reverse">
        <svg viewBox="0 0 320 320" className="w-full h-full drop-shadow-[0_24px_42px_rgba(124,58,237,0.18)]" fill="none">
          <path
            d="M 40 260 C 130 175, 235 185, 300 290"
            stroke="url(#liquid-bottom-ribbon)"
            strokeWidth="56"
            strokeLinecap="round"
            className="opacity-65"
          />
          <path
            d="M 45 255 C 132 172, 232 182, 295 285"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            className="opacity-85"
          />
          <defs>
            <linearGradient id="liquid-bottom-ribbon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C084FC" stopOpacity="0.7" />
              <stop offset="45%" stopColor="#818CF8" stopOpacity="0.6" />
              <stop offset="80%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.65" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  )
}
