'use client'

import { useLanguage } from '@/lib/language-context'
import { CheckCircle2 } from 'lucide-react'

export function About() {
  const { t, dir } = useLanguage()

  return (
    <section id="about" className="py-16 sm:py-20 md:py-32 bg-gradient-to-b from-white to-[#f5f5f0] dark:from-[#0a0e27] dark:to-[#1a2642] px-3 sm:px-4 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left - Image/Visual */}
          <div className="flex items-center justify-center" style={{ order: dir === 'rtl' ? 2 : 1 }}>
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-gradient-to-br from-[#DC8C00] to-[#DCA000] rounded-lg opacity-20 filter blur-2xl"></div>
              <div className="relative bg-gradient-to-br from-[#002850] to-[#145078] dark:from-[#1a2642] dark:to-[#2a3652] rounded-lg p-8 text-white shadow-xl">
                <h3 className="text-3xl font-bold mb-6">{t.about.mission}</h3>
                <p className="text-lg leading-relaxed">{t.about.missionDesc}</p>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div style={{ order: dir === 'rtl' ? 1 : 2 }}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002850] dark:text-white mb-4 sm:mb-6 transition-colors duration-300">{t.about.title}</h2>
            <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 mb-6 sm:mb-8 leading-relaxed transition-colors duration-300">{t.about.description}</p>

            {/* Benefits List */}
            <div className="space-y-3 sm:space-y-4">
              {t.about.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-3 sm:gap-4">
                  <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#146428] dark:text-[#22c55e] flex-shrink-0 mt-0.5 sm:mt-1 transition-colors duration-300" />
                  <span className="text-sm sm:text-base md:text-lg text-gray-700 dark:text-gray-300 transition-colors duration-300">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
