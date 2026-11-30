import React, { useState, useEffect } from 'react'

function detectActiveRoute() {
  if (typeof window === 'undefined') return 'home'
  const path = window.location.pathname.toLowerCase()
  const hash = window.location.hash.toLowerCase()
  const search = new URLSearchParams(window.location.search).get('page')?.toLowerCase()

  if (search === 'about' || path.includes('/about') || hash === '#about' || hash === '#/about' || hash.startsWith('#about') || hash.startsWith('#/about')) {
    return 'about'
  }
  if (
    search === 'services' ||
    path.includes('/services') ||
    hash === '#services' ||
    hash === '#/services' ||
    hash === '#services-page' ||
    hash.startsWith('#/services') ||
    hash.startsWith('#services')
  ) {
    return 'services'
  }
  if (
    search === 'portfolio' ||
    path.includes('/portfolio') ||
    hash === '#portfolio' ||
    hash === '#/portfolio' ||
    hash.startsWith('#/portfolio') ||
    hash.startsWith('#portfolio')
  ) {
    return 'portfolio'
  }
  if (hash === '#contact' || hash.startsWith('#contact')) {
    return 'contact'
  }
  return 'home'
}

// Configurable WhatsApp destination phone & default enquiry message
// Developers can set VITE_WHATSAPP_NUMBER in .env (e.g. 15553827400 or international format)
const WHATSAPP_PHONE = import.meta.env.VITE_WHATSAPP_NUMBER || ''
const WHATSAPP_DEFAULT_MESSAGE = encodeURIComponent(
  'Hello Experio team, I would like to enquire about your digital services.'
)

export default function Header({ _onOpenQuote, activePage }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [detectedRoute, setDetectedRoute] = useState(detectActiveRoute)

  useEffect(() => {
    const handleRouteChange = () => {
      setDetectedRoute(detectActiveRoute())
    }
    window.addEventListener('popstate', handleRouteChange)
    window.addEventListener('hashchange', handleRouteChange)
    return () => {
      window.removeEventListener('popstate', handleRouteChange)
      window.removeEventListener('hashchange', handleRouteChange)
    }
  }, [])

  const currentRoute = activePage || detectedRoute

  // Track scroll position for elevated glass state
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Manage body scroll on mobile menu toggle
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [mobileMenuOpen])

  // Five Clean Core Navigation Items (Unwanted items removed, Services submenu removed)
  const navLinks = [
    { name: 'Home', href: '#', active: currentRoute === 'home' },
    { name: 'About Us', href: '#about', active: currentRoute === 'about' },
    { name: 'Services', href: '#/services', active: currentRoute === 'services' },
    { name: 'Portfolio', href: '#/portfolio', active: currentRoute === 'portfolio' },
    { name: 'Contact', href: '#contact', active: currentRoute === 'contact' },
  ]

  const handleWhatsAppEnquiry = () => {
    const cleanPhone = WHATSAPP_PHONE ? WHATSAPP_PHONE.replace(/[^0-9]/g, '') : ''
    const waUrl = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${WHATSAPP_DEFAULT_MESSAGE}`
      : `https://wa.me/?text=${WHATSAPP_DEFAULT_MESSAGE}`
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  // Official WhatsApp SVG Icon
  const WhatsAppIcon = (
    <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 pointer-events-none ${
          isScrolled ? 'pt-2.5 sm:pt-3' : 'pt-3 sm:pt-4.5'
        }`}
      >
        <div className="content-container">
          <nav
            className={`pointer-events-auto relative flex items-center justify-between px-5 sm:px-7 rounded-2xl sm:rounded-[22px] bg-[#101B35] border border-[#263754] transition-all duration-300 ${
              isScrolled
                ? 'py-2.5 sm:py-3 shadow-[0_12px_36px_-6px_rgba(0,0,0,0.55)] border-[#2d4166]'
                : 'py-3 sm:py-3.5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
            }`}
            aria-label="Main Navigation"
          >
            {/* Logo Alignment Left */}
            <a
              href="#"
              className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-lg shrink-0 cursor-pointer"
              aria-label="Experio Home"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-900/90 to-indigo-900/90 border border-blue-400/30 flex flex-col justify-center items-center gap-1 p-1.5 shadow-sm group-hover:border-blue-400/60 transition-colors">
                <span className="w-5 h-1 rounded-full bg-blue-500"></span>
                <span className="w-4 h-1 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 self-start ml-0.5"></span>
                <span className="w-5 h-1 rounded-full bg-cyan-400 self-end mr-0.5"></span>
              </div>
              <span className="text-xl sm:text-[22px] font-extrabold tracking-tight text-white font-heading">
                Experio
              </span>
            </a>

            {/* Desktop Navigation Links — Centered, Even Spacing, Direct Links (Manrope Typography) */}
            <div className="hidden lg:flex items-center gap-1.5 xl:gap-2.5 text-sm font-medium font-heading">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`group/link relative inline-flex items-center justify-center px-3.5 xl:px-4 py-2 rounded-xl text-sm font-heading font-medium tracking-tight transition-all duration-200 cursor-pointer select-none ${
                    link.active
                      ? 'bg-[#263B60] text-white font-semibold shadow-[0_2px_8px_rgba(0,0,0,0.25)] border border-[#38527D]/70'
                      : 'text-white/85 hover:text-white hover:bg-[#263B60] hover:border-[#38527D]/50 hover:shadow-[0_2px_8px_rgba(0,0,0,0.2)] border border-transparent'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                </a>
              ))}
            </div>

            {/* Right Action: WhatsApp Enquiry Button (Manrope Typography) */}
            <div className="hidden lg:flex items-center shrink-0">
              <button
                type="button"
                onClick={handleWhatsAppEnquiry}
                className="group inline-flex items-center gap-2.5 px-5 sm:px-6 py-2.5 rounded-full text-sm font-semibold font-heading text-white bg-[#25D366] hover:bg-[#20BA5A] shadow-[0_4px_16px_0_rgba(37,211,102,0.35)] hover:shadow-[0_8px_24px_0_rgba(37,211,102,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] cursor-pointer"
                aria-label="WhatsApp Enquiry"
              >
                {WhatsAppIcon}
                <span>WhatsApp Enquiry</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl text-white/90 hover:text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </nav>
        </div>

        {/* ====================================================================
            MOBILE DRAWER MENU (Clean 5 Direct Links + WhatsApp Button)
            ==================================================================== */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-4 top-[72px] sm:top-[80px] z-50 p-5 rounded-2xl sm:rounded-[20px] bg-[#101B35] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] border border-[#263754] max-h-[82vh] overflow-y-auto animate-in fade-in slide-in-from-top-3 duration-200 pointer-events-auto">
            <div className="flex flex-col gap-2 font-heading">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`group/link relative flex items-center justify-between text-base font-semibold font-heading py-3 px-4 rounded-xl transition-all duration-200 cursor-pointer ${
                    link.active
                      ? 'bg-[#263B60] text-white border border-[#38527D] shadow-[0_2px_8px_rgba(0,0,0,0.25)]'
                      : 'text-slate-200 hover:text-white hover:bg-[#263B60] hover:border-[#38527D]/50 border border-transparent'
                  }`}
                >
                  <span>{link.name}</span>
                  {link.active && (
                    <span className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.9)]" />
                  )}
                </a>
              ))}

              {/* Mobile WhatsApp Enquiry CTA Button */}
              <div className="pt-3 mt-2 border-t border-[#263754]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    handleWhatsAppEnquiry()
                  }}
                  className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-base font-semibold font-heading text-white bg-[#25D366] hover:bg-[#20BA5A] shadow-[0_4px_16px_0_rgba(37,211,102,0.35)] transition-all cursor-pointer"
                  aria-label="WhatsApp Enquiry"
                >
                  {WhatsAppIcon}
                  <span>WhatsApp Enquiry</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Structural layout spacer to preserve exact document flow and prevent content overlap */}
      <div className="h-[74px] sm:h-[84px] w-full shrink-0 pointer-events-none" aria-hidden="true" />
    </>
  )
}
