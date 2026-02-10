'use client'

import { useLanguage } from '@/lib/language-context'
import { Button } from '@/components/ui/button'
import { MessageCircle, Phone, MapPin, Mail } from 'lucide-react'

export function Contact() {
  const { t } = useLanguage()

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Bonjour, je suis intéressé par vos services de panneaux solaires')
    window.open(`https://wa.me/216${t.contact.phone.replace(/\s/g, '')}?text=${message}`, '_blank')
  }

  const handleFacebook = () => {
    window.open('https://facebook.com/solarioergy', '_blank')
  }

  const handleEmail = () => {
    window.location.href = 'mailto:contact@solarioenergy.tn'
  }

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-32 bg-gradient-to-b from-[#002850] to-[#145078] dark:from-[#0a0e27] dark:to-[#1a2642] text-white px-3 sm:px-4 transition-colors duration-500">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 sm:mb-4">{t.contact.title}</h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-200">{t.contact.subtitle}</p>
        </div>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-12">
          {/* Location */}
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 sm:p-8 hover:bg-opacity-20 transition-all duration-300">
            <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
              <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-[#DC8C00] flex-shrink-0" />
              <h3 className="text-lg sm:text-2xl font-bold">{t.contact.locationLabel}</h3>
            </div>
            <p className="text-sm sm:text-base md:text-lg text-gray-200">{t.contact.location}</p>
          </div>

          {/* Phone */}
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 sm:p-8 hover:bg-opacity-20 transition-all duration-300">
            <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
              <Phone className="w-6 h-6 sm:w-8 sm:h-8 text-[#DCA000] flex-shrink-0" />
              <h3 className="text-lg sm:text-2xl font-bold">{t.contact.phoneLabel}</h3>
            </div>
            <p className="text-sm sm:text-base md:text-lg text-gray-200">+216 {t.contact.phone}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <Button
            onClick={handleWhatsApp}
            className="px-4 sm:px-6 py-2.5 sm:py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            {t.contact.whatsapp}
          </Button>

          <Button
            onClick={handleFacebook}
            className="px-4 sm:px-6 py-2.5 sm:py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            {t.contact.facebook}
          </Button>

          <Button
            onClick={handleEmail}
            className="px-4 sm:px-6 py-2.5 sm:py-3 bg-[#DC8C00] hover:bg-[#c97a00] text-white font-semibold rounded-lg transition-colors duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
            {t.contact.email}
          </Button>
        </div>

        {/* CTA Message */}
        <div className="mt-10 sm:mt-12 bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 sm:p-8 text-center border border-white border-opacity-20">
          <h3 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">{t.contact.ctaTitle}</h3>
          <p className="text-sm sm:text-base text-gray-200">{t.contact.ctaDesc}</p>
        </div>
      </div>
    </section>
  )
}
