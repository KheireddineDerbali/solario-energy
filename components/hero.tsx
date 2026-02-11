'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/language-context'
import { useTheme } from '@/lib/theme-context'
import { Button } from '@/components/ui/button'
import { Zap, DollarSign, Leaf } from 'lucide-react'
import Image from 'next/image'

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
          {/* Left side - Logo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center justify-center order-2 md:order-1 py-8 sm:py-10 md:py-0 h-64 sm:h-80 md:h-96 lg:h-full"
          >
            <div className="relative w-full aspect-square max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-[#DC8C00] to-[#DCA000] rounded-full opacity-20 filter blur-3xl animate-blob"></div>
              <Image
                src="/projects/logo-soloario.png"
                alt="Solario Energy Logo"
                fill
                className="object-contain p-8 sm:p-12 drop-shadow-2xl"
                priority
              />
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
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
