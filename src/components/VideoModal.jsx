import React, { useEffect, useState } from 'react'

export default function VideoModal({ isOpen, onClose }) {
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100/70 flex items-center justify-center text-blue-600">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            </div>
            <div>
              <h3 id="video-modal-title" className="text-base font-bold text-slate-900 font-heading">
                Inside Experio: How We Drive Real Growth
              </h3>
              <p className="text-xs text-slate-500">Official Brand & Methodology Showcase (2 min)</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors focus:outline-none"
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Video Player Display Container */}
        <div className="relative aspect-video w-full bg-slate-950 flex flex-col items-center justify-center overflow-hidden">
          {isPlaying ? (
            <div className="relative w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white text-center">
              <div className="w-16 h-16 rounded-full bg-blue-600/20 border border-blue-400/40 flex items-center justify-center mb-4 animate-pulse">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                  </svg>
                </div>
              </div>
              <h4 className="text-lg font-bold">Connecting to Experio Media Stream</h4>
              <p className="text-sm text-slate-300 mt-1 max-w-md">
                Streamlining high-definition client case reviews, data intelligence pipelines, and creative strategy walk-throughs.
              </p>
              <button
                type="button"
                onClick={() => setIsPlaying(false)}
                className="mt-6 px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold backdrop-blur-md transition-colors"
              >
                Back to Preview
              </button>
            </div>
          ) : (
            <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-tr from-slate-900 via-blue-950 to-purple-950 text-white p-6">
              {/* Background Graphic Grid */}
              <div
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
                  backgroundSize: '24px 24px',
                }}
              />

              {/* Play Button */}
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                className="group relative z-10 w-20 h-20 rounded-full bg-gradient-brand p-1 shadow-[0_10px_35px_rgba(37,99,235,0.45)] hover:scale-105 transition-all duration-300 focus:outline-none"
                aria-label="Play video"
              >
                <div className="w-full h-full rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white ml-1 transition-transform group-hover:scale-110"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </button>

              <h4 className="relative z-10 text-xl font-bold font-heading mt-5">
                Experio Growth Philosophy
              </h4>
              <p className="relative z-10 text-sm text-slate-300 max-w-md text-center mt-1">
                See how our data-driven growth marketing ecosystem accelerated over 5,000+ brands worldwide.
              </p>

              {/* Badges */}
              <div className="relative z-10 flex items-center gap-3 mt-4 text-xs text-slate-400">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> 4K Ultra HD
                </span>
                <span>•</span>
                <span>Closed Captions</span>
                <span>•</span>
                <span>English (EN)</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
