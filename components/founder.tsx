'use client'

import { useLanguage } from '@/lib/language-context'

export function Founder() {
  const { t, dir } = useLanguage()

  return (
    <section id="founder" className="py-16 sm:py-20 md:py-32 bg-gradient-to-b from-white to-[#f5f5f0] dark:from-[#0a0e27] dark:to-[#1a2642] px-3 sm:px-4 transition-colors duration-500">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002850] dark:text-white text-center mb-12 sm:mb-16 transition-colors duration-300">{t.founder.title}</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 items-center">
          {/* Left - Image placeholder */}
          <div style={{ order: dir === 'rtl' ? 2 : 1 }}>
            <div className="relative w-full aspect-square md:aspect-[4/5] lg:aspect-square">
              <div className="absolute inset-0 bg-gradient-to-br from-[#DC8C00] to-[#DCA000] rounded-2xl opacity-20 filter blur-2xl transform rotate-3"></div>
              <div className="relative h-full w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-[#1a2642]">
                <img
                  src="/projects/founder.jpg"
                  alt={t.founder.name}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#002850] to-transparent p-6 pt-20">
                  <p className="text-white font-bold text-lg">{t.founder.name}</p>
                  <p className="text-[#DC8C00] text-sm font-medium">{t.founder.role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Bio */}
          <div className="md:col-span-2" style={{ order: dir === 'rtl' ? 1 : 2 }}>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#145078] dark:text-[#DC8C00] mb-4 sm:mb-6 transition-colors duration-300">{t.founder.name}</h3>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6 sm:mb-8 transition-colors duration-300">{t.founder.bio}</p>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex gap-3 sm:gap-4">
                <div className="w-1 bg-[#DC8C00] rounded-full flex-shrink-0"></div>
                <div className="min-w-0">
                  <h4 className="font-bold text-[#002850] dark:text-white text-sm sm:text-base transition-colors duration-300">{t.founder.experienceTitle}</h4>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">{t.founder.experienceDesc}</p>
                </div>
              </div>
              <div className="flex gap-3 sm:gap-4">
                <div className="w-1 bg-[#146428] rounded-full flex-shrink-0"></div>
                <div className="min-w-0">
                  <h4 className="font-bold text-[#002850] dark:text-white text-sm sm:text-base transition-colors duration-300">{t.founder.certifiedTitle}</h4>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">{t.founder.certifiedDesc}</p>
                </div>
              </div>
              <div className="flex gap-3 sm:gap-4">
                <div className="w-1 bg-[#DCA000] rounded-full flex-shrink-0"></div>
                <div className="min-w-0">
                  <h4 className="font-bold text-[#002850] dark:text-white text-sm sm:text-base transition-colors duration-300">{t.founder.passionTitle}</h4>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">{t.founder.passionDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
