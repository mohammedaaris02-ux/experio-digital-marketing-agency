import React, { useState, useEffect } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'

function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    if (typeof window === 'undefined') return 'home'
    const path = window.location.pathname.toLowerCase()
    const hash = window.location.hash.toLowerCase()
    const search = new URLSearchParams(window.location.search).get('page')?.toLowerCase()

    if (search === 'about' || path === '/about' || path === '/about-us' || hash === '#about' || hash === '#/about' || hash.startsWith('#about') || hash.startsWith('#/about')) {
      return 'about'
    }
    if (
      search === 'services' ||
      path === '/services' ||
      path === '/services-page' ||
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
      path === '/portfolio' ||
      path === '/portfolio-page' ||
      hash === '#/portfolio' ||
      hash === '#portfolio' ||
      hash.startsWith('#/portfolio') ||
      hash.startsWith('#portfolio')
    ) {
      return 'portfolio'
    }
    if (
      search === 'contact' ||
      path === '/contact' ||
      path === '/contact-us' ||
      hash === '#contact' ||
      hash === '#/contact' ||
      hash === '#contact-us' ||
      hash.startsWith('#/contact') ||
      hash.startsWith('#contact')
    ) {
      return 'contact'
    }
    return 'home'
  })

  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.toLowerCase()
      const hash = window.location.hash.toLowerCase()
      const search = new URLSearchParams(window.location.search).get('page')?.toLowerCase()

      if (search === 'about' || path === '/about' || path === '/about-us' || hash === '#about' || hash === '#/about' || hash.startsWith('#about') || hash.startsWith('#/about')) {
        setCurrentPage('about')
        window.scrollTo({ top: 0, behavior: 'instant' })
      } else if (
        search === 'services' ||
        path === '/services' ||
        path === '/services-page' ||
        hash === '#services' ||
        hash === '#/services' ||
        hash === '#services-page' ||
        hash.startsWith('#/services') ||
        hash.startsWith('#services')
      ) {
        setCurrentPage('services')
        window.scrollTo({ top: 0, behavior: 'instant' })
      } else if (
        search === 'portfolio' ||
        path === '/portfolio' ||
        path === '/portfolio-page' ||
        hash === '#/portfolio' ||
        hash === '#portfolio' ||
        hash.startsWith('#/portfolio') ||
        hash.startsWith('#portfolio')
      ) {
        setCurrentPage('portfolio')
        window.scrollTo({ top: 0, behavior: 'instant' })
      } else if (
        search === 'contact' ||
        path === '/contact' ||
        path === '/contact-us' ||
        hash === '#contact' ||
        hash === '#/contact' ||
        hash === '#contact-us' ||
        hash.startsWith('#/contact') ||
        hash.startsWith('#contact')
      ) {
        setCurrentPage('contact')
        window.scrollTo({ top: 0, behavior: 'instant' })
      } else {
        setCurrentPage('home')
      }
    }

    window.addEventListener('popstate', handleLocationChange)
    window.addEventListener('hashchange', handleLocationChange)
    return () => {
      window.removeEventListener('popstate', handleLocationChange)
      window.removeEventListener('hashchange', handleLocationChange)
    }
  }, [])

  if (currentPage === 'about') {
    return <About />
  }

  if (currentPage === 'services') {
    return <Services />
  }

  if (currentPage === 'portfolio') {
    return <Portfolio />
  }

  if (currentPage === 'contact') {
    return <Contact />
  }

  return <Home />
}

export default App
