'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/language-context'
import { useTheme } from '@/lib/theme-context'
import { Button } from '@/components/ui/button'
import { Zap, DollarSign, Leaf } from 'lucide-react'

export function Hero() {
  const { t, language } = useLanguage()
  const { theme } = useTheme()

  const handleContact = () => {
    const contactSection = document.getElementById('contact')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
  }

  const services = t.hero.servicesList
  const benefits = [
    { icon: Zap, text: t.hero.benefits[0].text },
    { icon: DollarSign, text: t.hero.benefits[1].text },
    { icon: Leaf, text: t.hero.benefits[2].text },
  ]

  return (
    <section className="relative flex items-center justify-center bg-white dark:bg-[#0a0e27] pt-20 sm:pt-24 md:pt-32 lg:pt-20 overflow-hidden transition-colors duration-500" style={{ minHeight: 'calc(100vh - 80px)' }}>
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-200 dark:bg-yellow-900 rounded-full filter blur-3xl opacity-20 dark:opacity-10 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 dark:bg-blue-900 rounded-full filter blur-3xl opacity-20 dark:opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">
          {/* Left side - Animated Solar Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center justify-center order-2 md:order-1 py-8 sm:py-10 md:py-0 h-64 sm:h-80 md:h-96 lg:h-full"
          >
            <div className="relative w-full aspect-square max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
              {/* Animated Solar Panel SVG */}
              <svg
                className="w-full h-full drop-shadow-2xl"
                viewBox="0 0 300 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Sun with animated rays */}
                <g className="animate-spin-slow">
                  <circle cx="150" cy="60" r="30" fill="#DC8C00" />
                  <circle cx="150" cy="60" r="25" fill="#DCA000" />
                </g>

                {/* Sun rays - animated */}
                <g stroke="#DC8C00" strokeWidth="2.5" opacity="0.7" className="animate-pulse">
                  <line x1="150" y1="10" x2="150" y2="25" strokeLinecap="round" />
                  <line x1="150" y1="95" x2="150" y2="110" strokeLinecap="round" />
                  <line x1="95" y1="60" x2="80" y2="60" strokeLinecap="round" />
                  <line x1="220" y1="60" x2="235" y2="60" strokeLinecap="round" />
                  <line x1="105" y1="25" x2="95" y2="15" strokeLinecap="round" />
                  <line x1="205" y1="105" x2="215" y2="115" strokeLinecap="round" />
                  <line x1="195" y1="25" x2="205" y2="15" strokeLinecap="round" />
                  <line x1="105" y1="105" x2="95" y2="115" strokeLinecap="round" />
                </g>

                {/* Main Solar Panel - animated tilt */}
                <g className="animate-panel-tilt">
                  <rect x="50" y="130" width="200" height="120" fill="url(#panelGradient)" rx="12" className="drop-shadow-lg" />

                  {/* Panel grid lines */}
                  <line x1="100" y1="130" x2="100" y2="250" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                  <line x1="150" y1="130" x2="150" y2="250" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                  <line x1="200" y1="130" x2="200" y2="250" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                  <line x1="50" y1="167" x2="250" y2="167" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                  <line x1="50" y1="205" x2="250" y2="205" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                </g>

                {/* Leaf accent - bouncing */}
                <g className="animate-leaf-bounce">
                  <path d="M 260 220 Q 280 190 260 160 Q 250 175 260 220" fill="#146428" opacity="0.8" />
                  <circle cx="260" cy="160" r="6" fill="#146428" opacity="0.9" />
                </g>

                {/* Gradients */}
                <defs>
                  <linearGradient id="panelGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#002850" />
                    <stop offset="50%" stopColor="#145078" />
                    <stop offset="100%" stopColor="#002850" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Glowing orbs */}
              <div className="absolute top-1/4 right-0 w-20 h-20 bg-yellow-300 dark:bg-yellow-500 rounded-full filter blur-2xl opacity-20 animate-float"></div>
              <div className="absolute bottom-1/4 left-0 w-16 h-16 bg-green-500 rounded-full filter blur-2xl opacity-15 animate-float animation-delay-2000"></div>
            </div>
          </motion.div>

          {/* Right side - Content */}
          <div className="flex flex-col justify-center space-y-6 sm:space-y-8 order-1 md:order-2">
            {/* Main heading */}
            <div className="space-y-3 sm:space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900 dark:text-white"
              >
                {t.hero.subtitle}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DC8C00] to-[#DCA000]">{t.hero.highlight}</span>
              </motion.h1>
            </div>

            {/* Services pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-1.5 sm:gap-2 md:gap-3"
            >
              {services.map((service, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className="px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2.5 rounded-full bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900 dark:from-opacity-20 dark:to-yellow-900 dark:to-opacity-20 border border-orange-200 dark:border-orange-700 cursor-default"
                >
                  <span className="text-xs sm:text-sm md:text-base font-semibold text-[#DC8C00] dark:text-[#DCA000]">
                    {service}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Benefits with icons */}
            <div className="space-y-2 sm:space-y-3 md:space-y-4 pt-2 sm:pt-3 md:pt-4">
              {benefits.map((benefit, idx) => {
                const Icon = benefit.icon
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + (idx * 0.1) }}
                    className="flex items-center gap-2.5 sm:gap-3 md:gap-4"
                  >
                    <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-[#002850] to-[#145078] dark:from-[#DC8C00] dark:to-[#DCA000] flex items-center justify-center">
                      <Icon className="w-4.5 h-4.5 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white dark:text-[#0a0e27]" />
                    </div>
                    <span className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 dark:text-gray-200">
                      {benefit.text}
                    </span>
                  </motion.div>
                )
              })}
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 md:gap-4 pt-4 sm:pt-5 md:pt-6"
            >
              <Button
                onClick={handleContact}
                className="px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 bg-gradient-to-r from-[#002850] to-[#145078] dark:from-[#DC8C00] dark:to-[#DCA000] hover:shadow-2xl hover:shadow-blue-500 dark:hover:shadow-orange-500 text-white dark:text-[#0a0e27] font-bold rounded-lg sm:rounded-xl transition-all duration-300 text-sm sm:text-base md:text-lg flex-1 sm:flex-none transform hover:scale-105"
              >
                {t.hero.cta}
              </Button>
              <Button
                variant="outline"
                className="px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 border-2 border-[#002850] dark:border-[#DC8C00] text-[#002850] dark:text-[#DC8C00] hover:bg-[#002850] dark:hover:bg-[#DC8C00] hover:text-white dark:hover:text-[#0a0e27] font-bold rounded-lg sm:rounded-xl transition-all duration-300 text-sm sm:text-base md:text-lg flex-1 sm:flex-none bg-transparent transform hover:scale-105"
              >
                {t.hero.discover}
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
