'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight, Droplets, Sprout, Scissors, Leaf } from 'lucide-react'

interface Service {
  id: string
  title: string
  icon: React.ReactNode
  image: string
  pitch: string
  description: string
}

export default function ServiceGrid() {
  const [hoveredService, setHoveredService] = useState<string | null>(null)
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set())

  const services: Service[] = [
    {
      id: 'lawn-care',
      title: 'Lawn Care Services',
      icon: <Scissors className="w-12 h-12" />,
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&h=800&fit=crop&q=80',
      pitch: 'Perfection in Every Blade',
      description: 'Professional lawn maintenance that transforms your outdoor space into a pristine, healthy green oasis.',
    },
    {
      id: 'irrigation',
      title: 'Irrigation Systems',
      icon: <Droplets className="w-12 h-12" />,
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&h=800&fit=crop&q=80',
      pitch: 'Smart Water, Smarter Gardens',
      description: 'Advanced irrigation solutions that save water, reduce costs, and keep your landscape thriving year-round.',
    },
    {
      id: 'garden',
      title: 'Garden Services',
      icon: <Sprout className="w-12 h-12" />,
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&h=800&fit=crop&q=80',
      pitch: 'Where Beauty Meets Nature',
      description: 'Complete garden design and maintenance services that create stunning outdoor spaces tailored to your vision.',
    },
    {
      id: 'hydroponics',
      title: 'Hydroponics',
      icon: <Leaf className="w-12 h-12" />,
      image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1200&h=800&fit=crop&q=80',
      pitch: 'Future Growth',
      description: 'Revolutionary soilless food production systems for your home or business—sustainable, efficient, and innovative.',
    },
  ]

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional lawn care, irrigation systems, garden services, and hydroponic solutions across Kenya and East Africa
          </p>
        </motion.div>
      </div>

      {/* Interactive Service Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
              className="relative h-96 rounded-2xl overflow-hidden shadow-xl cursor-pointer group"
            >
              {/* Background with image or gradient */}
              {imageErrors.has(service.id) || (!service.image.startsWith('/') && !service.image.startsWith('http')) ? (
                <div
                  className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                  style={{ background: 'linear-gradient(135deg, #80a536 0%, #557026 100%)' }}
                />
              ) : (
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  loading="lazy"
                  quality={85}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  onError={() => {
                    setImageErrors(prev => new Set(prev).add(service.id))
                  }}
                  unoptimized={false}
                />
              </div>
              )}

              {/* Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${
                  hoveredService && hoveredService !== service.id
                    ? 'opacity-60'
                    : 'opacity-100'
                }`}
              />

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-8">
                {/* Icon */}
                <motion.div
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="text-white mb-4"
                >
                  {service.icon}
                </motion.div>

                {/* Title - Always visible */}
                <h3 className="text-3xl font-bold text-white mb-3">
                  {service.title}
                </h3>

                {/* Description - Shows on hover */}
                <AnimatePresence>
                  {hoveredService === service.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="text-brand-green text-xl font-semibold mb-3">
                        {service.pitch}
                      </p>
                      <p className="text-white/90 text-base mb-4 leading-relaxed">
                        {service.description}
                      </p>
                      <motion.a
                        href={`/services/${service.id}`}
                        whileHover={{ x: 5 }}
                        className="inline-flex items-center space-x-2 text-white font-semibold hover:text-brand-green transition-colors"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-5 h-5" />
                      </motion.a>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Hover indicator */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: hoveredService === service.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-0 left-0 right-0 h-1 bg-brand-green origin-left"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

