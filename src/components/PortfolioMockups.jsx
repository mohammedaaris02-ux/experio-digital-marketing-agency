import React from 'react'

/**
 * 1. NovaPayMockup: Electric Blue & Violet Fintech & Payments SaaS Platform
 */
export function NovaPayMockup() {
  return (
    <div className="relative w-full h-full min-h-[190px] sm:min-h-[210px] rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 p-3 text-white shadow-xl border border-white/10 overflow-hidden font-sans select-none flex flex-col justify-between">
      {/* Ambient background glow inside mockup */}
      <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-blue-500/20 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-purple-500/20 blur-2xl pointer-events-none" />

      {/* Browser Bar */}
      <div className="relative z-10 flex items-center justify-between pb-2 border-b border-white/10 text-xs text-slate-400">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-rose-500/80" />
          <span className="w-2 h-2 rounded-full bg-amber-500/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
        </div>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[9px] text-slate-300">
          <svg className="w-2.5 h-2.5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span className="font-mono truncate max-w-[110px]">app.novapay.io</span>
        </div>
        <span className="inline-flex items-center gap-1 text-[9px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
          <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
          Live
        </span>
      </div>

      {/* Main SaaS Surface: Metrics & Revenue Chart */}
      <div className="relative z-10 flex flex-col justify-between flex-1 pt-2 space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Total Volume</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-base sm:text-lg font-bold font-heading text-white">$4.82M</span>
              <span className="text-[9px] text-emerald-400 font-semibold">+34.8%</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Speed</span>
            <span className="text-[11px] font-mono text-blue-300 font-semibold">0.42s</span>
          </div>
        </div>

        {/* SVG Wave Chart */}
        <div className="relative h-16 sm:h-20 w-full mt-auto">
          <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 240 60">
            <defs>
              <linearGradient id="novapay-chart-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="novapay-chart-stroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="50%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>
            </defs>
            <path
              d="M0,45 C30,40 60,20 90,28 C120,36 150,12 180,18 C210,24 225,8 240,10 L240,60 L0,60 Z"
              fill="url(#novapay-chart-fill)"
            />
            <path
              d="M0,45 C30,40 60,20 90,28 C120,36 150,12 180,18 C210,24 225,8 240,10"
              fill="none"
              stroke="url(#novapay-chart-stroke)"
              strokeWidth="2"
            />
            <circle cx="180" cy="18" r="3" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
            <circle cx="240" cy="10" r="3" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Mini Transaction Footer */}
        <div className="flex items-center justify-between text-[9px] text-slate-400 pt-1 border-t border-white/5 font-mono">
          <span>Stripe Gateway</span>
          <span className="text-emerald-400">+$2,410.00</span>
        </div>
      </div>
    </div>
  )
}

/**
 * 2. SynthetixMockup: Cyan & Electric Blue AI & Neural Workflow Canvas
 */
export function SynthetixMockup() {
  return (
    <div className="relative w-full h-full min-h-[190px] sm:min-h-[210px] rounded-2xl bg-gradient-to-br from-slate-950 via-cyan-950/40 to-slate-900 p-3 text-white shadow-xl border border-cyan-500/20 overflow-hidden font-sans select-none flex flex-col justify-between">
      {/* Cyan ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full bg-cyan-500/15 blur-2xl pointer-events-none" />

      {/* Browser Bar */}
      <div className="relative z-10 flex items-center justify-between pb-2 border-b border-cyan-500/20 text-xs text-slate-400">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-rose-500/80" />
          <span className="w-2 h-2 rounded-full bg-amber-500/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
        </div>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-[9px] text-cyan-300">
          <span className="w-1 h-1 rounded-full bg-cyan-400 animate-ping" />
          <span className="font-mono truncate max-w-[110px]">synthetix.ai</span>
        </div>
        <span className="text-[9px] font-mono text-cyan-400">v3.4-LLM</span>
      </div>

      {/* Interactive Node Flow Canvas */}
      <div className="relative z-10 my-auto py-2">
        {/* SVG Node Connections */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 240 70" fill="none">
          <path
            d="M 50 35 C 80 35, 90 20, 120 20"
            stroke="url(#cyan-glow-line)"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <path
            d="M 50 35 C 80 35, 90 50, 120 50"
            stroke="url(#cyan-glow-line)"
            strokeWidth="1.5"
          />
          <path
            d="M 170 35 C 190 35, 195 35, 215 35"
            stroke="url(#cyan-glow-line)"
            strokeWidth="2"
          />
          <defs>
            <linearGradient id="cyan-glow-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Nodes */}
        <div className="relative flex items-center justify-between gap-1">
          {/* Node 1: Ingest */}
          <div className="p-1.5 rounded-lg bg-slate-900/90 border border-cyan-500/40 text-left w-16">
            <div className="text-[7px] text-cyan-400 font-semibold">STREAM</div>
            <div className="text-[9px] font-bold text-white leading-tight">Ingest</div>
          </div>

          {/* Node 2: Core Embeddings */}
          <div className="p-1.5 rounded-lg bg-cyan-950/80 border border-cyan-400/50 shadow-[0_0_12px_rgba(6,182,212,0.3)] text-left w-20">
            <div className="text-[7px] text-cyan-300 font-semibold">NEURAL</div>
            <div className="text-[9px] font-bold text-white leading-tight">Vectors</div>
            <div className="text-[7px] text-slate-300 font-mono">14ms</div>
          </div>

          {/* Node 3: Output */}
          <div className="p-1.5 rounded-lg bg-gradient-to-br from-cyan-600 to-blue-600 border border-white/20 text-left w-16">
            <div className="text-[7px] text-cyan-100 font-semibold">OUTPUT</div>
            <div className="text-[9px] font-bold text-white leading-tight">Action</div>
          </div>
        </div>
      </div>

      {/* Mini Performance Telemetry */}
      <div className="relative z-10 flex items-center justify-between pt-1 border-t border-cyan-500/20 text-[9px] text-slate-400 font-mono">
        <span className="text-cyan-300">GPU: 94.2%</span>
        <span>1.4M tok/s</span>
      </div>
    </div>
  )
}

/**
 * 3. AuraLuxeMockup: Pink & Violet Editorial Luxury E-Commerce Atelier
 */
export function AuraLuxeMockup() {
  return (
    <div className="relative w-full h-full min-h-[190px] sm:min-h-[210px] rounded-2xl bg-gradient-to-br from-[#1C0F24] via-[#2A1435] to-[#160B1F] p-3 text-white shadow-xl border border-pink-500/20 overflow-hidden font-sans select-none flex flex-col justify-between">
      {/* Pink & violet atmospheric glow */}
      <div className="absolute top-0 right-0 w-36 h-36 rounded-full bg-pink-500/20 blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-36 h-36 rounded-full bg-violet-500/20 blur-2xl pointer-events-none" />

      {/* Browser Bar */}
      <div className="relative z-10 flex items-center justify-between pb-2 border-b border-pink-500/20 text-xs text-slate-400">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-rose-500/80" />
          <span className="w-2 h-2 rounded-full bg-amber-500/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
        </div>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-pink-950/60 border border-pink-500/30 text-[9px] text-pink-200">
          <span className="font-mono truncate max-w-[110px]">auraluxe.paris</span>
        </div>
        <span className="text-[9px] text-pink-300 font-serif tracking-widest">1892</span>
      </div>

      {/* Main Luxury Composition */}
      <div className="relative z-10 flex items-center justify-between py-1 flex-1">
        <div className="space-y-1 text-left flex-1 pr-2">
          <span className="inline-block text-[8px] font-semibold tracking-widest text-pink-400 uppercase bg-pink-500/10 px-1.5 py-0.5 rounded border border-pink-500/20">
            Édition Limitée
          </span>
          <h4 className="font-serif text-xs sm:text-sm text-white font-medium tracking-wide leading-tight">
            N° 07 Élixir
          </h4>
          <p className="text-[9px] text-pink-100/70 font-light leading-snug">
            Bergamot • Iris • Ambre Noir
          </p>
        </div>

        {/* 3D Glass Flask Icon Silhouette */}
        <div className="relative w-14 h-18 sm:w-16 sm:h-20 flex items-center justify-center flex-shrink-0">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-pink-500/30 via-purple-500/20 to-pink-300/30 border border-pink-300/40 shadow-[0_4px_16px_rgba(236,72,153,0.3)] backdrop-blur-md rotate-3" />
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-4 h-3 rounded-sm bg-gradient-to-b from-amber-200 to-amber-400 border border-amber-100/50" />
            <div className="w-9 h-11 rounded bg-white/20 border border-white/60 backdrop-blur-md flex flex-col items-center justify-center mt-0.5">
              <span className="text-[6px] font-serif tracking-widest text-white/90">AURA</span>
              <span className="text-[6px] font-mono text-pink-200">50ML</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bag Bar */}
      <div className="relative z-10 flex items-center justify-between pt-1 border-t border-pink-500/20 text-[9px] text-pink-200/80">
        <span className="flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-pink-400" />
          WebGL 3D
        </span>
        <span className="text-white font-medium">€ 285 →</span>
      </div>
    </div>
  )
}

/**
 * 4. PulseMetricsMockup: Coral & Emerald Growth & Performance Marketing Hub
 */
export function PulseMetricsMockup() {
  return (
    <div className="relative w-full h-full min-h-[190px] sm:min-h-[210px] rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-[#1b120c] p-3 text-white shadow-xl border border-orange-500/20 overflow-hidden font-sans select-none flex flex-col justify-between">
      {/* Coral & Emerald atmospheric glow */}
      <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-orange-500/15 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-emerald-500/15 blur-2xl pointer-events-none" />

      {/* Browser Bar */}
      <div className="relative z-10 flex items-center justify-between pb-2 border-b border-white/10 text-xs text-slate-400">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-rose-500/80" />
          <span className="w-2 h-2 rounded-full bg-amber-500/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
        </div>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[9px] text-slate-300">
          <span className="w-1 h-1 rounded-full bg-orange-400" />
          <span className="font-mono truncate max-w-[110px]">pulsemetrics.io</span>
        </div>
        <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
          Real-Time
        </span>
      </div>

      {/* Attribution Bars */}
      <div className="relative z-10 flex flex-col justify-between flex-1 py-1 space-y-1.5">
        <div className="flex items-center justify-between text-[9px] text-slate-300">
          <span className="font-semibold">Attribution ROAS</span>
          <span className="text-orange-400 font-mono">4.62x Blended</span>
        </div>

        {/* Bar 1 */}
        <div className="space-y-0.5">
          <div className="flex justify-between text-[8px] text-slate-400">
            <span>Google Ads</span>
            <span className="text-emerald-400">5.2x</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 w-[85%]" />
          </div>
        </div>

        {/* Bar 2 */}
        <div className="space-y-0.5">
          <div className="flex justify-between text-[8px] text-slate-400">
            <span>Meta Retargeting</span>
            <span className="text-emerald-400">4.1x</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-orange-400 to-emerald-400 w-[70%]" />
          </div>
        </div>

        {/* Bar 3 */}
        <div className="space-y-0.5">
          <div className="flex justify-between text-[8px] text-slate-400">
            <span>Organic Search</span>
            <span className="text-emerald-400">6.8x</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 w-[92%]" />
          </div>
        </div>
      </div>

      {/* Telemetry Footer */}
      <div className="relative z-10 flex items-center justify-between pt-1 border-t border-white/5 text-[9px] text-slate-400">
        <span>CAC: $24.60</span>
        <span className="text-emerald-400 font-mono font-semibold">Lift +142%</span>
      </div>
    </div>
  )
}

/**
 * 5. BusinessWebsiteMockup: Modern Business Website Concept (Web Design & Development)
 */
export function BusinessWebsiteMockup() {
  return (
    <div className="relative w-full h-full min-h-[190px] sm:min-h-[210px] rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 p-3 text-white shadow-xl border border-white/10 overflow-hidden font-sans select-none flex flex-col justify-between">
      {/* Ambient background glow */}
      <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-blue-500/20 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-indigo-500/15 blur-2xl pointer-events-none" />

      {/* Browser Bar */}
      <div className="relative z-10 flex items-center justify-between pb-2 border-b border-white/10 text-xs text-slate-400">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-rose-500/80" />
          <span className="w-2 h-2 rounded-full bg-amber-500/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
        </div>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[9px] text-slate-300">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
          <span className="font-mono truncate max-w-[120px]">nexuscorp.global</span>
        </div>
        <span className="text-[9px] text-blue-300 bg-blue-500/10 px-1.5 py-0.5 rounded border border-blue-500/20">
          Demo
        </span>
      </div>

      {/* Hero Visual Mockup Surface */}
      <div className="relative z-10 flex flex-col justify-between flex-1 py-1 space-y-2">
        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-[8px] text-blue-300 font-mono uppercase tracking-wider block">Enterprise Portal</span>
            <span className="text-xs sm:text-sm font-bold font-heading text-white">Next-Gen Digital Core</span>
          </div>
          <span className="text-[9px] text-slate-300 bg-white/10 px-2 py-0.5 rounded-full">v3.2</span>
        </div>

        {/* 2-column preview cards */}
        <div className="grid grid-cols-2 gap-1.5 pt-1">
          <div className="rounded-xl bg-white/5 border border-white/10 p-2">
            <span className="text-[8px] text-slate-400 block">Performance</span>
            <span className="text-xs font-mono font-bold text-emerald-400">99.8%</span>
            <span className="text-[7px] text-slate-400 block mt-0.5">Uptime SLA</span>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-2">
            <span className="text-[8px] text-slate-400 block">Core Vitals</span>
            <span className="text-xs font-mono font-bold text-blue-300">0.24s</span>
            <span className="text-[7px] text-slate-400 block mt-0.5">LCP Grade A</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between pt-1 border-t border-white/5 text-[9px] text-slate-400">
        <span>Responsive Viewport: 4K • Mobile</span>
        <span className="text-blue-300 font-mono">100% Fluid</span>
      </div>
    </div>
  )
}

/**
 * 6. BrandIdentityMockup: Creative Brand Identity Concept (Branding & Graphic Design)
 */
export function BrandIdentityMockup() {
  return (
    <div className="relative w-full h-full min-h-[190px] sm:min-h-[210px] rounded-2xl bg-gradient-to-br from-slate-900 via-stone-900 to-amber-950/80 p-3 text-white shadow-xl border border-white/10 overflow-hidden font-sans select-none flex flex-col justify-between">
      {/* Ambient background glow */}
      <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-amber-500/20 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-rose-500/15 blur-2xl pointer-events-none" />

      {/* Workspace Bar */}
      <div className="relative z-10 flex items-center justify-between pb-2 border-b border-white/10 text-xs text-slate-400">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-rose-500/80" />
          <span className="w-2 h-2 rounded-full bg-amber-500/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
        </div>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[9px] text-slate-300">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span className="font-mono truncate max-w-[120px]">kromastudio.design</span>
        </div>
        <span className="text-[9px] text-amber-300 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
          Demo
        </span>
      </div>

      {/* Brand Identity Board Surface */}
      <div className="relative z-10 flex flex-col justify-between flex-1 py-1 space-y-2">
        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-[8px] text-amber-300 font-mono uppercase tracking-wider block">Identity System</span>
            <span className="text-xs sm:text-sm font-bold font-heading text-white">Visual Tokens & Logomark</span>
          </div>
          <span className="text-[11px] font-mono font-bold text-amber-400">Aa / Gg</span>
        </div>

        {/* Color Palette Swatches */}
        <div className="space-y-1">
          <span className="text-[8px] text-slate-400 block">Brand Palette Tokens</span>
          <div className="flex items-center gap-1.5">
            <span className="flex-1 h-3.5 rounded-md bg-[#D97706] shadow-sm" />
            <span className="flex-1 h-3.5 rounded-md bg-[#2563EB] shadow-sm" />
            <span className="flex-1 h-3.5 rounded-md bg-[#7C3AED] shadow-sm" />
            <span className="flex-1 h-3.5 rounded-md bg-[#0D9488] shadow-sm" />
            <span className="flex-1 h-3.5 rounded-md bg-[#101B35] shadow-sm border border-white/15" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between pt-1 border-t border-white/5 text-[9px] text-slate-400">
        <span>Design Guidelines</span>
        <span className="text-amber-300 font-mono">Brand Token Spec</span>
      </div>
    </div>
  )
}
