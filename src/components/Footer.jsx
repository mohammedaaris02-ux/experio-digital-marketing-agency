import React from 'react'

const CURRENT_YEAR = 2026

// Configurable social URLs with fallbacks matching Contact page
const INSTAGRAM_URL = import.meta.env.VITE_INSTAGRAM_URL || 'https://instagram.com'
const FACEBOOK_URL = import.meta.env.VITE_FACEBOOK_URL || 'https://facebook.com'
const LINKEDIN_URL = import.meta.env.VITE_LINKEDIN_URL || 'https://linkedin.com'

export default function Footer({ onOpenQuote }) {

  const quickLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ]

  const serviceLinks = [
    { name: 'Digital Marketing', href: '#services' },
    { name: 'Web Design & Development', href: '#services' },
    { name: 'SEO & Analytics', href: '#services' },
    { name: 'Social Media Marketing', href: '#services' },
    { name: 'Branding & Graphic Design', href: '#services' },
    { name: 'AI & Automation', href: '#services' },
  ]

  const socialLinks = [
    {
      name: 'Instagram',
      href: INSTAGRAM_URL,
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: FACEBOOK_URL,
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: LINKEDIN_URL,
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
  ]

  const handleStartProjectClick = (e) => {
    e.preventDefault()
    if (onOpenQuote) {
      onOpenQuote()
    } else {
      const el = document.getElementById('contact')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer
      aria-label="Experio Site Footer"
      className="relative w-full pt-16 sm:pt-20 pb-12 overflow-hidden text-white"
      style={{ backgroundColor: '#080F1F' }}
    >
      <div className="content-container">
        {/* 4-Column Main Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#263449]">
          {/* COLUMN 1: Brand & Bio (4 cols on lg) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              {/* Experio 3-bar Brand Mark + Logo Text */}
              <a href="#" className="inline-flex items-center gap-3 group mb-5 focus:outline-none">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex flex-col justify-center items-center gap-1 p-1.5 shadow-md">
                  <div className="w-full h-1 bg-white rounded-full transition-transform group-hover:scale-x-90" />
                  <div className="w-4/5 h-1 bg-white/90 rounded-full transition-transform group-hover:scale-x-110" />
                  <div className="w-full h-1 bg-white rounded-full transition-transform group-hover:scale-x-95" />
                </div>
                <span className="text-2xl font-black font-heading text-white tracking-tight">
                  Experio
                </span>
              </a>

              <p className="text-sm text-[#94A3B8] leading-relaxed font-sans max-w-sm mb-6">
                We help businesses grow through creative strategy, digital marketing and modern technology.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Experio on ${social.name}`}
                  className="w-9 h-9 rounded-full bg-[#111D33] border border-[#263449] flex items-center justify-center text-[#94A3B8] hover:text-[#FACC15] hover:border-[#FACC15]/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2: Quick Links (2 cols on lg) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-[#94A3B8] hover:text-[#FACC15] transition-colors duration-200 inline-block focus:outline-none focus:underline"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Our Services (3 cols on lg) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="text-sm text-[#94A3B8] hover:text-[#FACC15] transition-colors duration-200 inline-block focus:outline-none focus:underline"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: Get In Touch (3 cols on lg) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono mb-4">
              Get In Touch
            </h3>
            <div className="space-y-3 text-sm text-[#94A3B8] mb-6">
              <p className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-[#FACC15] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:hello@experio.agency" className="hover:text-white transition-colors">
                  hello@experio.agency
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-[#FACC15] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+1 (555) 382-7400</span>
              </p>
              <p className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-[#FACC15] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Anna Nagar, Chennai, Tamil Nadu, India</span>
              </p>
            </div>

            <button
              type="button"
              onClick={handleStartProjectClick}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#FACC15] hover:text-white uppercase tracking-wider font-mono group focus:outline-none"
            >
              <span>Start a Project</span>
              <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>© {CURRENT_YEAR} Experio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-[#FACC15] transition-colors">
              Privacy Policy
            </a>
            <span className="text-[#263449]">|</span>
            <a href="#terms" className="hover:text-[#FACC15] transition-colors">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
