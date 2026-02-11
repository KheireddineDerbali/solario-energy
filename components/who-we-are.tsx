'use client'

import { useLanguage } from '@/lib/language-context'
import { motion } from 'framer-motion'
import { Sun, Activity } from 'lucide-react'

export function WhoWeAre() {
  const { t, dir } = useLanguage()

  return (
    <section id="who-we-are" className="py-20 bg-white dark:bg-[#0a0e27] transition-colors duration-500 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-[#002850] dark:text-white mb-6"
          >
            {t.whoWeAre.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            {t.whoWeAre.description}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Photovoltaic Domain */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-gray-50 dark:bg-[#1a2642] p-8 rounded-2xl border border-gray-100 dark:border-[#2a3652] hover:shadow-xl transition-all duration-300"
          >
            <div className="w-14 h-14 bg-[#DC8C00]/10 rounded-xl flex items-center justify-center mb-6">
              <Sun className="w-8 h-8 text-[#DC8C00]" />
            </div>
            <h3 className="text-2xl font-bold text-[#002850] dark:text-white mb-4">
              {t.whoWeAre.photovoltaicTitle}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {t.whoWeAre.photovoltaicDesc}
            </p>
          </motion.div>

          {/* Activity Domain */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-gray-50 dark:bg-[#1a2642] p-8 rounded-2xl border border-gray-100 dark:border-[#2a3652] hover:shadow-xl transition-all duration-300"
          >
            <div className="w-14 h-14 bg-[#146428]/10 rounded-xl flex items-center justify-center mb-6">
              <Activity className="w-8 h-8 text-[#146428]" />
            </div>
            <h3 className="text-2xl font-bold text-[#002850] dark:text-white mb-4">
              {t.whoWeAre.activityTitle}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {t.whoWeAre.activityDesc}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
