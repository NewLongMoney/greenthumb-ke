'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'

// Stable playlist constant to satisfy react-hooks/exhaustive-deps
const PLAYLIST = [
  '/videos/Greenthumb Website Shot 1.mp4',
  '/videos/Greenthumb Website Shot 2.mp4',
  '/videos/Greenthumb Website Shot 3.mp4',
  '/videos/Greenthumb Website Shot 4.mp4',
]

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)
  const [videoIndex, setVideoIndex] = useState(0)

  // Defer background video loading until after first interaction or idle time
  useEffect(() => {
    const enable = () => setShouldLoadVideo(true)
    const idleId =
      typeof (window as any).requestIdleCallback === 'function'
        ? (window as any).requestIdleCallback(() => setShouldLoadVideo(true))
        : window.setTimeout(() => setShouldLoadVideo(true), 1200)

    const events = ['touchstart', 'click', 'keydown', 'mousemove', 'scroll']
    events.forEach((evt) => document.addEventListener(evt, enable, { once: true, passive: true }))

    return () => {
      if (typeof (window as any).cancelIdleCallback === 'function') {
        ;(window as any).cancelIdleCallback(idleId as any)
      } else {
        clearTimeout(idleId as any)
      }
    }
  }, [])

  // Lightweight playlist handler: when one video ends, load the next source and play.
  useEffect(() => {
    if (!shouldLoadVideo) return
    const el = videoRef.current
    if (!el) return

    const ensurePlay = () => {
      el.muted = true
      el.playsInline = true
      el.autoplay = true
      el.play().catch(() => {
        // retry shortly if autoplay was blocked momentarily
        setTimeout(() => el.play().catch(() => {}), 150)
      })
    }

    // Set current source
    el.src = PLAYLIST[videoIndex % PLAYLIST.length]
    el.load()

    const onCanPlay = () => ensurePlay()
    const onEnded = () => {
      setVideoIndex((i) => (i + 1) % PLAYLIST.length)
    }

    el.addEventListener('canplay', onCanPlay, { once: true })
    el.addEventListener('ended', onEnded)
    // Fallback: if already ready, play
    if (el.readyState >= 2) ensurePlay()

    return () => {
      el.removeEventListener('ended', onEnded)
    }
  }, [shouldLoadVideo, videoIndex])

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Single, deferred video background */}
      <div className="absolute inset-0 z-[1]" aria-hidden="true">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="none"
          loop
          controls={false}
          className="w-full h-full object-cover absolute inset-0"
          style={{ pointerEvents: 'none' }}
          {...(shouldLoadVideo
            ? { src: '/videos/Greenthumb Website Shot 1.mp4', autoPlay: true }
            : {})}
        />
        <div className="absolute inset-0 video-overlay z-20" />
      </div>

      {/* Fallback gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 -left-4 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob" />
          <div className="absolute top-0 -right-4 w-72 h-72 bg-brand-green rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-primary-300 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-4000" />
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col justify-center pt-28 pb-12 md:pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
            >
              Best Irrigation & Lawn Care
              <br />
              <span className="text-brand-green">Company in Kenya</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl md:text-2xl text-white/90 mb-10 leading-relaxed max-w-3xl mx-auto"
            >
              Professional lawn care services, smart irrigation systems, and garden maintenance 
              across Kenya and East Africa. Trusted by hundreds of homeowners and businesses in Nairobi.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group bg-[#557026] text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-2xl hover:bg-[#43581f] hover:shadow-brand-green/50 flex items-center space-x-2 min-w-[280px] justify-center"
              >
                <span>Start Your Transformation</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <motion.a
                href="#services"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group text-white font-semibold text-lg flex items-center space-x-2 hover:text-brand-green"
              >
                <span>Explore Our Mission</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-8 sm:mt-12 w-full flex flex-col items-center justify-center gap-4 rounded-3xl border border-white/20 bg-white/10 p-6 text-white/80 backdrop-blur-2xl sm:flex-row sm:gap-8"
            >
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                <a
                  href="tel:+254702005560"
                  className="flex items-center space-x-2 hover:text-brand-green transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span className="font-medium">Call: 0702 005 560</span>
                </a>
                <a
                  href="https://wa.me/254702005560"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 hover:text-brand-green transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  <span className="font-medium">WhatsApp</span>
                </a>
              </div>
              <span className="hidden sm:block text-white/40">|</span>
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                <a
                  href="tel:+254704096417"
                  className="flex items-center space-x-2 hover:text-brand-green transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span className="font-medium">Call: 0704 096 417</span>
                </a>
                <a
                  href="https://wa.me/254704096417"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 hover:text-brand-green transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  <span className="font-medium">WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
