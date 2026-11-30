import React, { useState, useEffect, useRef } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import QuoteModal from '../components/QuoteModal'

// Configurable backend endpoint for production enquiry dispatch
// If not configured, the frontend gracefully falls back to direct mailto / WhatsApp delivery
const CONTACT_API_ENDPOINT = import.meta.env.VITE_CONTACT_API_URL || ''

// Configurable social URLs with fallbacks
const INSTAGRAM_URL = import.meta.env.VITE_INSTAGRAM_URL || 'https://instagram.com'
const FACEBOOK_URL = import.meta.env.VITE_FACEBOOK_URL || 'https://facebook.com'
const LINKEDIN_URL = import.meta.env.VITE_LINKEDIN_URL || 'https://linkedin.com'

// Configurable WhatsApp enquiry phone
const WHATSAPP_PHONE = import.meta.env.VITE_WHATSAPP_NUMBER || ''

export default function Contact() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false)

  // Motion preference
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  // Intersection visibility states for section entrance animations
  const [heroVisible, setHeroVisible] = useState(() => prefersReducedMotion)
  const [introVisible, setIntroVisible] = useState(() => prefersReducedMotion)
  const [infoVisible, setInfoVisible] = useState(() => prefersReducedMotion)
  const [formVisible, setFormVisible] = useState(() => prefersReducedMotion)
  const [trustVisible, setTrustVisible] = useState(() => prefersReducedMotion)

  const heroRef = useRef(null)
  const introRef = useRef(null)
  const infoRef = useRef(null)
  const formRef = useRef(null)
  const trustRef = useRef(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (e) => {
      setPrefersReducedMotion(e.matches)
      if (e.matches) {
        setHeroVisible(true)
        setIntroVisible(true)
        setInfoVisible(true)
        setFormVisible(true)
        setTrustVisible(true)
      }
    }
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return

    const observe = (ref, setVisible) => {
      if (!ref.current) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        },
        { threshold: 0.1 }
      )
      observer.observe(ref.current)
      return observer
    }

    const obs1 = observe(heroRef, setHeroVisible)
    const obs2 = observe(introRef, setIntroVisible)
    const obs3 = observe(infoRef, setInfoVisible)
    const obs4 = observe(formRef, setFormVisible)
    const obs5 = observe(trustRef, setTrustVisible)

    return () => {
      obs1?.disconnect()
      obs2?.disconnect()
      obs3?.disconnect()
      obs4?.disconnect()
      obs5?.disconnect()
    }
  }, [prefersReducedMotion])

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  })

  const [formErrors, setFormErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionSuccess, setSubmissionSuccess] = useState(false)
  const [fallbackMode, setFallbackMode] = useState(false)

  // Validation rules
  const validateForm = () => {
    const errors = {}

    // 1. Full Name
    if (!formData.fullName.trim()) {
      errors.fullName = 'Full Name is required.'
    } else if (formData.fullName.trim().length < 2) {
      errors.fullName = 'Name must be at least 2 characters.'
    }

    // 2. Phone Number (validate digits, optional +, dashes/spaces, at least 7 digits)
    const phoneDigits = formData.phone.replace(/\D/g, '')
    if (!formData.phone.trim()) {
      errors.phone = 'Phone Number is required.'
    } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      errors.phone = 'Please enter a valid phone number (7 to 15 digits).'
    }

    // 3. Email Address
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email.trim()) {
      errors.email = 'Email Address is required.'
    } else if (!emailRegex.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.'
    }

    // 4. Service Selection
    if (!formData.service) {
      errors.service = 'Please select a service.'
    }

    // 5. Message
    if (!formData.message.trim()) {
      errors.message = 'Enquiry Message is required.'
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Please provide at least 10 characters describing your project.'
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error for field once edited
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    // Check if an actual backend submission endpoint is configured
    if (CONTACT_API_ENDPOINT) {
      try {
        const response = await fetch(CONTACT_API_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...formData,
            submittedAt: new Date().toISOString(),
          }),
        })

        if (!response.ok) {
          throw new Error(`Submission failed with status: ${response.status}`)
        }

        setSubmissionSuccess(true)
        setFallbackMode(false)
      } catch {
        setFormErrors({
          general: 'Enquiry submission failed over the network. Please try again or use direct email.',
        })
      } finally {
        setIsSubmitting(false)
      }
    } else {
      // HONEST SUBMISSION FLOW:
      // No server backend is currently configured in this static frontend.
      // Do NOT claim "Message sent successfully" to the server.
      // Instead, present the verified Enquiry Hand-Off panel empowering the user
      // to deliver it directly via their Email Client or WhatsApp, and instructions
      // for configuring VITE_CONTACT_API_URL.
      setTimeout(() => {
        setIsSubmitting(false)
        setFallbackMode(true)
      }, 400)
    }
  }

  const handleOpenEmailClient = () => {
    const subject = encodeURIComponent(`Project Enquiry: ${formData.service || 'Experio Services'} - ${formData.fullName}`)
    const body = encodeURIComponent(
      `Hello Experio Team,\n\n` +
      `I would like to submit a project enquiry with the following details:\n\n` +
      `Name: ${formData.fullName}\n` +
      `Phone: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Service: ${formData.service}\n\n` +
      `Project Details:\n${formData.message}\n\n` +
      `Best regards,\n${formData.fullName}`
    )
    window.location.href = `mailto:hello@experio.com?subject=${subject}&body=${body}`
  }

  const handleOpenWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Experio Team, I'm ${formData.fullName}. I'd like to discuss a ${formData.service} project.\n` +
      `Phone: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Details: ${formData.message}`
    )
    const phone = WHATSAPP_PHONE.replace(/[^0-9]/g, '')
    const url = phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleResetForm = () => {
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      service: '',
      message: '',
    })
    setFormErrors({})
    setSubmissionSuccess(false)
    setFallbackMode(false)
  }

  // Content Highlight Items for Section 2
  const introHighlights = [
    {
      id: 'vision',
      step: '01',
      title: 'Share Your Vision',
      description: 'Tell us about your business, project idea and goals.',
      icon: (
        <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
    },
    {
      id: 'solutions',
      step: '02',
      title: 'Explore Solutions',
      description: 'Discover the right digital services for your requirements.',
      icon: (
        <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      id: 'forward',
      step: '03',
      title: 'Move Forward Together',
      description: 'Start planning a solution that supports your business.',
      icon: (
        <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      ),
    },
  ]

  // Customer Trust Blocks for Section 5
  const trustBlocks = [
    {
      id: 'communication',
      title: 'Transparent Communication',
      description: 'Clear updates and honest communication throughout the project.',
      icon: (
        <svg className="w-6 h-6 text-[#FFC300]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
    },
    {
      id: 'strategy',
      title: 'Strategy-Driven Approach',
      description: 'Every solution begins with understanding your business objectives.',
      icon: (
        <svg className="w-6 h-6 text-[#FFC300]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      id: 'quality',
      title: 'Quality-First Delivery',
      description: 'Attention to detail, usability and reliable execution.',
      icon: (
        <svg className="w-6 h-6 text-[#FFC300]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
    },
    {
      id: 'growth',
      title: 'Long-Term Growth',
      description: 'Digital solutions designed to support your evolving business needs.',
      icon: (
        <svg className="w-6 h-6 text-[#FFC300]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
  ]

  return (
    <div className="relative min-h-screen text-slate-900 overflow-x-clip bg-[#FFFFFF]">
      {/* Floating Liquid Glass Header with Active Underline for Contact */}
      <Header onOpenQuote={() => setIsQuoteModalOpen(true)} activePage="contact" />

      <main id="main-content">
        {/* ====================================================================
            SECTION 1 — CONTACT HERO
            Background: #F2F5FF
            Center-aligned, elegant typography, no CTA button
            ==================================================================== */}
        <section
          id="contact-hero"
          ref={heroRef}
          aria-labelledby="contact-hero-heading"
          className="relative w-full pt-36 sm:pt-44 lg:pt-48 pb-20 sm:pb-28 lg:pb-32 overflow-hidden text-center"
          style={{ backgroundColor: '#F2F5FF' }}
        >
          <div className="content-container">
            <div
              className={`max-w-4xl mx-auto flex flex-col items-center transition-all duration-700 ease-out ${
                heroVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Small Label Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100/70 border border-blue-200/80 shadow-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600 font-heading">
                  GET IN TOUCH
                </span>
              </div>

              {/* Main Heading */}
              <h1
                id="contact-hero-heading"
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-[#0F172A] tracking-tight leading-[1.14] mb-6 max-w-3xl"
              >
                Let's Start a Conversation About Your{' '}
                <span className="text-blue-600">Next Big Idea.</span>
              </h1>

              {/* Supporting Description */}
              <p
                className={`text-base sm:text-lg lg:text-xl text-[#64748B] leading-relaxed font-sans max-w-2xl mx-auto transition-all duration-700 ease-out delay-150 ${
                  heroVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                Whether you are planning a new website, looking to strengthen your digital presence or exploring creative digital solutions, we would love to hear from you. Share your ideas with us and let's explore what's possible.
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 2 — CONTACT INTRODUCTION
            Background: #FFF9E6 (Warm Cream)
            3 Simple Content Highlights
            ==================================================================== */}
        <section
          id="contact-intro"
          ref={introRef}
          aria-labelledby="contact-intro-heading"
          className="relative w-full py-20 sm:py-28 lg:py-32 overflow-hidden"
          style={{ backgroundColor: '#FFF9E6' }}
        >
          <div className="content-container">
            {/* Header */}
            <div
              className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-700 ease-out ${
                introVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 border border-amber-200/80 text-amber-800 text-xs font-bold uppercase tracking-widest mb-4 font-heading">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                LET'S CONNECT
              </div>
              <h2
                id="contact-intro-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#0F172A] tracking-tight mb-5"
              >
                We're Here to Understand Your Ideas.
              </h2>
              <p className="text-base sm:text-lg text-[#64748B] font-sans leading-relaxed">
                Every great project begins with a conversation. Tell us about your business, your goals and the challenges you want to solve. Our team will review your enquiry and help you understand the next steps.
              </p>
            </div>

            {/* 3 Content Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {introHighlights.map((item, idx) => (
                <div
                  key={item.id}
                  className={`relative p-8 rounded-2xl bg-white border border-amber-100/90 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between ${
                    introVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{
                    transitionDelay: prefersReducedMotion ? '0ms' : `${idx * 120}ms`,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center">
                        {item.icon}
                      </div>
                      <span className="text-xs font-bold font-mono text-amber-600/70 tracking-widest">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold font-heading text-[#0F172A] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#64748B] font-sans leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 3 — HORIZONTAL CONTACT INFORMATION
            Background: #EAF7F2 (Mint / Sage)
            Three equal-sized horizontal cards on desktop + Social media icons row
            ==================================================================== */}
        <section
          id="contact-info"
          ref={infoRef}
          aria-labelledby="contact-info-heading"
          className="relative w-full py-20 sm:py-28 lg:py-32 overflow-hidden"
          style={{ backgroundColor: '#EAF7F2' }}
        >
          <div className="content-container">
            {/* Header */}
            <div
              className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-700 ease-out ${
                infoVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200/80 text-emerald-800 text-xs font-bold uppercase tracking-widest mb-4 font-heading">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                CONTACT DETAILS
              </div>
              <h2
                id="contact-info-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#0F172A] tracking-tight mb-4"
              >
                Reach Out Through Direct Channels.
              </h2>
              <p className="text-sm sm:text-base text-emerald-800/80 font-medium">
                Note: Placeholder contact channels shown below for demonstration.
              </p>
            </div>

            {/* Three Equal-Sized Horizontal Cards on Desktop, 2-col on Tablet, Stacked on Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto mb-14">
              {/* Card 1: Email */}
              <div
                className={`p-8 sm:p-10 rounded-2xl bg-white border border-emerald-100/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between ${
                  infoVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-6">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 font-mono block mb-2">
                    EMAIL US
                  </span>
                  <a
                    href="mailto:hello@experio.com"
                    className="text-lg sm:text-xl font-bold font-heading text-[#0F172A] hover:text-emerald-600 transition-colors block mb-2 break-words"
                  >
                    hello@experio.com
                  </a>
                  <p className="text-xs text-[#64748B] font-sans">
                    Drop us an email anytime and our team will get back to you shortly.
                  </p>
                </div>
                <div className="pt-6 border-t border-slate-100 mt-6">
                  <a
                    href="mailto:hello@experio.com"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 hover:text-emerald-800 font-heading group"
                  >
                    <span>Send Email</span>
                    <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Card 2: Phone */}
              <div
                className={`p-8 sm:p-10 rounded-2xl bg-white border border-emerald-100/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between ${
                  infoVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: prefersReducedMotion ? '0ms' : '100ms' }}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-6">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 font-mono block mb-2">
                    CALL US
                  </span>
                  <a
                    href="tel:+919000012345"
                    className="text-lg sm:text-xl font-bold font-heading text-[#0F172A] hover:text-emerald-600 transition-colors block mb-2"
                  >
                    +91 90000 12345
                  </a>
                  <p className="text-xs text-[#64748B] font-sans">
                    Available Monday to Friday, 9:00 AM – 6:00 PM IST.
                  </p>
                </div>
                <div className="pt-6 border-t border-slate-100 mt-6">
                  <a
                    href="tel:+919000012345"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 hover:text-emerald-800 font-heading group"
                  >
                    <span>Place Call</span>
                    <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Card 3: Address */}
              <div
                className={`p-8 sm:p-10 rounded-2xl bg-white border border-emerald-100/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between md:col-span-2 lg:col-span-1 ${
                  infoVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: prefersReducedMotion ? '0ms' : '200ms' }}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-6">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 font-mono block mb-2">
                    VISIT US
                  </span>
                  <p className="text-lg sm:text-xl font-bold font-heading text-[#0F172A] mb-2 leading-snug">
                    Anna Nagar, Chennai, Tamil Nadu, India
                  </p>
                  <p className="text-xs text-[#64748B] font-sans">
                    Schedule an appointment for an in-person discovery discussion.
                  </p>
                </div>
                <div className="pt-6 border-t border-slate-100 mt-6">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700/70 font-heading">
                    <span>Sample Address</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Social Media Links — Recognizable Brand Icons */}
            <div className="max-w-md mx-auto text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0F172A]/70 font-mono block mb-4">
                Connect on Social Channels
              </span>
              <div className="flex items-center justify-center gap-4">
                {/* Instagram */}
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Experio on Instagram"
                  className="w-12 h-12 rounded-full bg-white border border-emerald-200/80 text-slate-700 hover:text-[#E4405F] hover:border-[#E4405F]/50 hover:shadow-lg hover:-translate-y-1 flex items-center justify-center transition-all duration-300 cursor-pointer"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Experio on Facebook"
                  className="w-12 h-12 rounded-full bg-white border border-emerald-200/80 text-slate-700 hover:text-[#1877F2] hover:border-[#1877F2]/50 hover:shadow-lg hover:-translate-y-1 flex items-center justify-center transition-all duration-300 cursor-pointer"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Experio on LinkedIn"
                  className="w-12 h-12 rounded-full bg-white border border-emerald-200/80 text-slate-700 hover:text-[#0A66C2] hover:border-[#0A66C2]/50 hover:shadow-lg hover:-translate-y-1 flex items-center justify-center transition-all duration-300 cursor-pointer"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 4 — CONTACT / PROJECT ENQUIRY FORM
            Background: #FCEEF5 (Soft Blush Pink)
            Clean pure white form card (#FFFFFF), full validation, honest delivery handling
            ==================================================================== */}
        <section
          id="contact-form"
          ref={formRef}
          aria-labelledby="contact-form-heading"
          className="relative w-full py-20 sm:py-28 lg:py-32 overflow-hidden"
          style={{ backgroundColor: '#FCEEF5' }}
        >
          <div className="content-container">
            {/* Header */}
            <div
              className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-700 ease-out ${
                formVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-100/90 border border-pink-200 text-pink-900 text-xs font-bold uppercase tracking-widest mb-4 font-heading">
                <span className="w-2 h-2 rounded-full bg-pink-600" />
                PROJECT ENQUIRY
              </div>
              <h2
                id="contact-form-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#0F172A] tracking-tight mb-5"
              >
                Tell Us About Your Project.
              </h2>
              <p className="text-base sm:text-lg text-[#64748B] font-sans leading-relaxed">
                Share a few details about your requirements. We'll use this information to understand your enquiry and respond with the appropriate next steps.
              </p>
            </div>

            {/* Form Container */}
            <div className="max-w-3xl mx-auto">
              <div
                className={`bg-white rounded-3xl p-8 sm:p-12 lg:p-14 shadow-xl border border-pink-100/80 transition-all duration-700 ease-out ${
                  formVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {/* Genuine Backend Success State (Only shown if actual API succeeded) */}
                {submissionSuccess && (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6">
                      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold font-heading text-[#0F172A] mb-3">
                      Enquiry Received
                    </h3>
                    <p className="text-base text-[#64748B] font-sans max-w-md mx-auto mb-8">
                      Thank you, {formData.fullName}. Your project enquiry has been submitted through the configured API endpoint.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="px-6 py-3 rounded-full bg-[#111111] hover:bg-black text-white font-heading font-bold text-sm tracking-wide transition-all shadow-md"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                )}

                {/* Honest Client-Side Fallback Action State (When backend endpoint is unconfigured) */}
                {fallbackMode && !submissionSuccess && (
                  <div className="py-6">
                    <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto mb-5">
                      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>

                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold font-heading text-[#0F172A] mb-2">
                        Enquiry Validated & Ready to Send
                      </h3>
                      <p className="text-sm sm:text-base text-[#64748B] font-sans max-w-xl mx-auto leading-relaxed">
                        Your project details have been validated. Because direct server API dispatch (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">VITE_CONTACT_API_URL</code>) is not yet connected in this environment, you can deliver your enquiry directly to us right now via your preferred method below:
                      </p>
                    </div>

                    {/* Enquiry Summary Card */}
                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 mb-8 text-sm">
                      <h4 className="font-bold text-slate-900 font-heading mb-3 uppercase tracking-wider text-xs">
                        Enquiry Summary
                      </h4>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-600">
                        <div>
                          <dt className="text-xs text-slate-400 font-mono">Full Name:</dt>
                          <dd className="font-semibold text-slate-800">{formData.fullName}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-400 font-mono">Service:</dt>
                          <dd className="font-semibold text-blue-600">{formData.service}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-400 font-mono">Email:</dt>
                          <dd className="font-semibold text-slate-800">{formData.email}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-400 font-mono">Phone:</dt>
                          <dd className="font-semibold text-slate-800">{formData.phone}</dd>
                        </div>
                        <div className="sm:col-span-2 pt-2 border-t border-slate-200/60">
                          <dt className="text-xs text-slate-400 font-mono">Message:</dt>
                          <dd className="text-slate-700 whitespace-pre-wrap mt-1">{formData.message}</dd>
                        </div>
                      </dl>
                    </div>

                    {/* Direct Delivery Actions */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                      <button
                        type="button"
                        onClick={handleOpenEmailClient}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-heading font-bold text-sm shadow-md hover:shadow-lg transition-all"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <span>Send via Email Client</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleOpenWhatsApp}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-heading font-bold text-sm shadow-md hover:shadow-lg transition-all"
                      >
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        <span>Send via WhatsApp</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFallbackMode(false)}
                        className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-700 font-heading font-medium text-sm transition-all"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                )}

                {/* Normal Form Display */}
                {!submissionSuccess && !fallbackMode && (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {formErrors.general && (
                      <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                        {formErrors.general}
                      </div>
                    )}

                    {/* 1. Full Name */}
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-bold text-[#0F172A] font-heading mb-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Alex Morgan"
                        aria-invalid={!!formErrors.fullName}
                        aria-describedby={formErrors.fullName ? 'fullName-error' : undefined}
                        className={`w-full px-4 py-3.5 rounded-xl border text-slate-900 bg-[#F8FAFC] focus:bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                          formErrors.fullName
                            ? 'border-red-400 focus:ring-red-300'
                            : 'border-slate-300 hover:border-slate-400 focus:border-blue-500 focus:ring-blue-100'
                        }`}
                      />
                      {formErrors.fullName && (
                        <p id="fullName-error" className="mt-1.5 text-xs text-red-600 font-medium">
                          {formErrors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Two Columns: Phone & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* 2. Phone Number */}
                      <div>
                        <label htmlFor="phone" className="block text-sm font-bold text-[#0F172A] font-heading mb-2">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 90000 12345"
                          aria-invalid={!!formErrors.phone}
                          aria-describedby={formErrors.phone ? 'phone-error' : undefined}
                          className={`w-full px-4 py-3.5 rounded-xl border text-slate-900 bg-[#F8FAFC] focus:bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                            formErrors.phone
                              ? 'border-red-400 focus:ring-red-300'
                              : 'border-slate-300 hover:border-slate-400 focus:border-blue-500 focus:ring-blue-100'
                          }`}
                        />
                        {formErrors.phone && (
                          <p id="phone-error" className="mt-1.5 text-xs text-red-600 font-medium">
                            {formErrors.phone}
                          </p>
                        )}
                      </div>

                      {/* 3. Email Address */}
                      <div>
                        <label htmlFor="email" className="block text-sm font-bold text-[#0F172A] font-heading mb-2">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="alex@company.com"
                          aria-invalid={!!formErrors.email}
                          aria-describedby={formErrors.email ? 'email-error' : undefined}
                          className={`w-full px-4 py-3.5 rounded-xl border text-slate-900 bg-[#F8FAFC] focus:bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                            formErrors.email
                              ? 'border-red-400 focus:ring-red-300'
                              : 'border-slate-300 hover:border-slate-400 focus:border-blue-500 focus:ring-blue-100'
                          }`}
                        />
                        {formErrors.email && (
                          <p id="email-error" className="mt-1.5 text-xs text-red-600 font-medium">
                            {formErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* 4. Select a Service */}
                    <div>
                      <label htmlFor="service" className="block text-sm font-bold text-[#0F172A] font-heading mb-2">
                        Select a Service <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        aria-invalid={!!formErrors.service}
                        aria-describedby={formErrors.service ? 'service-error' : undefined}
                        className={`w-full px-4 py-3.5 rounded-xl border text-slate-900 bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          formErrors.service
                            ? 'border-red-400 focus:ring-red-300'
                            : 'border-slate-300 hover:border-slate-400 focus:border-blue-500 focus:ring-blue-100'
                        }`}
                      >
                        <option value="">Please select a service...</option>
                        <option value="Digital Marketing">Digital Marketing</option>
                        <option value="Web Design & Development">Web Design & Development</option>
                        <option value="SEO & Analytics">SEO & Analytics</option>
                        <option value="Social Media Marketing">Social Media Marketing</option>
                        <option value="Branding & Graphic Design">Branding & Graphic Design</option>
                        <option value="AI & Automation">AI & Automation</option>
                        <option value="Other">Other</option>
                      </select>
                      {formErrors.service && (
                        <p id="service-error" className="mt-1.5 text-xs text-red-600 font-medium">
                          {formErrors.service}
                        </p>
                      )}
                    </div>

                    {/* 5. Enquiry Message */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-bold text-[#0F172A] font-heading mb-2">
                        Enquiry Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project, goals and requirements..."
                        aria-invalid={!!formErrors.message}
                        aria-describedby={formErrors.message ? 'message-error' : undefined}
                        className={`w-full px-4 py-3.5 rounded-xl border text-slate-900 bg-[#F8FAFC] focus:bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all resize-y ${
                          formErrors.message
                            ? 'border-red-400 focus:ring-red-300'
                            : 'border-slate-300 hover:border-slate-400 focus:border-blue-500 focus:ring-blue-100'
                        }`}
                      />
                      {formErrors.message && (
                        <p id="message-error" className="mt-1.5 text-xs text-red-600 font-medium">
                          {formErrors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#111111] hover:bg-black text-white font-heading font-bold text-base tracking-wide shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#111111] focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>Validating Enquiry...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Enquiry</span>
                            <svg
                              className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-1.5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-center text-xs text-[#94A3B8] font-sans pt-2">
                      We value your privacy. Your information is used strictly to understand and respond to your project requirements.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 5 — CUSTOMER TRUST SECTION
            Background: #101B35 (Dark Premium Navy)
            White headings, light grey descriptions, yellow accent details (#FFC300)
            4 Aligned Content Blocks
            ==================================================================== */}
        <section
          id="contact-trust"
          ref={trustRef}
          aria-labelledby="contact-trust-heading"
          className="relative w-full py-20 sm:py-28 lg:py-32 overflow-hidden text-white"
          style={{ backgroundColor: '#101B35' }}
        >
          <div className="content-container">
            {/* Header */}
            <div
              className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-700 ease-out ${
                trustVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFC300]/15 border border-[#FFC300]/40 text-[#FFC300] text-xs font-bold uppercase tracking-widest mb-4 font-heading">
                <span className="w-2 h-2 rounded-full bg-[#FFC300] animate-pulse" />
                WHY CHOOSE EXPERIO
              </div>
              <h2
                id="contact-trust-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight mb-5"
              >
                Your Business Deserves a Digital Partner You Can Trust.
              </h2>
              <p className="text-base sm:text-lg text-[#94A3B8] font-sans leading-relaxed">
                We believe successful digital partnerships are built through clear communication, thoughtful strategy and a commitment to quality. Our focus is on understanding your needs and delivering solutions that support your business goals.
              </p>
            </div>

            {/* 4 Trust Blocks Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {trustBlocks.map((block, idx) => (
                <div
                  key={block.id}
                  className={`p-7 sm:p-8 rounded-2xl bg-[#16223F] border border-[#263449] hover:border-[#FFC300]/40 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between ${
                    trustVisible || prefersReducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{
                    transitionDelay: prefersReducedMotion ? '0ms' : `${idx * 100}ms`,
                  }}
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#1F2F54] border border-[#2B3F6C] flex items-center justify-center mb-6">
                      {block.icon}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold font-heading text-white mb-3">
                      {block.title}
                    </h3>
                    <p className="text-sm text-[#94A3B8] font-sans leading-relaxed">
                      {block.description}
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-[#263449]/80 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFC300]" />
                    <span className="text-[11px] font-mono tracking-wider uppercase text-[#FFC300]/80">
                      Experio Guarantee
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          SECTION 6 — EXISTING FOOTER
          Preserved completely unchanged
          ==================================================================== */}
      <Footer onOpenQuote={() => setIsQuoteModalOpen(true)} />

      {/* Quote Consultation Modal */}
      {isQuoteModalOpen && (
        <QuoteModal
          isOpen={isQuoteModalOpen}
          onClose={() => setIsQuoteModalOpen(false)}
        />
      )}
    </div>
  )
}
