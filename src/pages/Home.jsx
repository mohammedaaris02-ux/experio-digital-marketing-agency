import React, { useState } from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import PortfolioSection from '../components/PortfolioSection'
import ServicesSection from '../components/ServicesSection'
import TestimonialsSection from '../components/TestimonialsSection'
import HowWeWorkSection from '../components/HowWeWorkSection'
import ContactCTASection from '../components/ContactCTASection'
import CustomerTrustSection from '../components/CustomerTrustSection'
import Footer from '../components/Footer'
import BackgroundDecorations from '../components/BackgroundDecorations'
import QuoteModal from '../components/QuoteModal'

export default function Home() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false)

  const handleExploreServices = () => {
    window.location.hash = '#/services'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const handleContactUs = () => {
    window.location.hash = '#contact'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const handleSelectService = (serviceId) => {
    window.location.hash = `#/services#service-${serviceId}`
  }

  const handleSelectProject = (projectId) => {
    window.location.hash = `#/portfolio#project-${projectId}`
  }

  const handleViewAllProjects = () => {
    window.location.hash = '#/portfolio'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div className="relative min-h-screen text-slate-900 selection:bg-blue-100 selection:text-blue-700 overflow-x-clip bg-[#FFFFFF]">
      {/* 1. Continuous Liquid Glass Background & Atmosphere */}
      <BackgroundDecorations />

      {/* 2. Floating Liquid Glass Header Navigation */}
      <Header onOpenQuote={() => setIsQuoteModalOpen(true)} activePage="home" />

      {/* Main Homepage Flow */}
      <main id="main-content">
        {/* 3. Hero Section (Explore Our Services navigates to Services; Contact Us navigates to Contact) */}
        <Hero
          onExploreServices={handleExploreServices}
          onContactUs={handleContactUs}
        />

        {/* 4. Our Portfolio – Featured Projects Section */}
        <PortfolioSection
          onSelectProject={handleSelectProject}
          onViewAllProjects={handleViewAllProjects}
        />

        {/* 5. Our Services Section */}
        <ServicesSection
          onSelectService={handleSelectService}
        />

        {/* 6. Client Testimonials Interactive Carousel Section */}
        <TestimonialsSection />

        {/* 7. How We Work Horizontal Timeline Section */}
        <HowWeWorkSection />

        {/* 8. Contact CTA Section (Navigates directly to Contact page without popup) */}
        <ContactCTASection />

        {/* 9. Customer Trust Section (#000000 Black) */}
        <CustomerTrustSection />
      </main>

      {/* 9. Premium Footer */}
      <Footer onOpenQuote={() => setIsQuoteModalOpen(true)} />

      {/* Interactive Get a Quote Modal */}
      {isQuoteModalOpen && (
        <QuoteModal
          isOpen={isQuoteModalOpen}
          onClose={() => setIsQuoteModalOpen(false)}
        />
      )}
    </div>
  )
}
