'use client'

import { useLanguage } from '@/lib/language-context'
import { Facebook, MessageCircle, Phone } from 'lucide-react'
import Image from 'next/image'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-[#002850] dark:bg-[#0a0e27] text-white px-3 sm:px-4 py-8 sm:py-12 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <Image
              src="/projects/logo-soloario.png"
              alt="Solario"
              width={64}
              height={64}
              className="w-12 h-12 sm:w-16 sm:h-16 mb-2 sm:mb-4 object-contain"
            />
            <p className="text-sm sm:text-base text-gray-300">{t.footer.company}</p>
            <p className="text-xs sm:text-sm text-gray-400 mt-1 sm:mt-2">{t.footer.tagline}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">{t.footer.navigation}</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-gray-300 text-sm sm:text-base">
              <li>
                <a href="#about" className="hover:text-[#DC8C00] transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#DC8C00] transition-colors">
                  {t.nav.projects}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#DC8C00] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#DC8C00] transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">{t.footer.services}</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-gray-300 text-sm sm:text-base">
              {t.footer.servicesList.map((service, idx) => (
                <li key={idx}>{service}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 md:col-span-1">
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">{t.footer.contact}</h4>
            <div className="space-y-2 sm:space-y-3">
              <a href="tel:+21625682604" className="flex items-center gap-2 text-gray-300 hover:text-[#DC8C00] transition-colors text-sm sm:text-base">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">+216 25 682 604</span>
              </a>
              <a href="https://wa.me/21625682604" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-[#DC8C00] transition-colors text-sm sm:text-base">
                <MessageCircle className="w-4 h-4 flex-shrink-0" />
                {t.footer.whatsapp}
              </a>
              <a href="https://www.facebook.com/profile.php?id=61588023893445" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-[#DC8C00] transition-colors text-sm sm:text-base">
                <Facebook className="w-4 h-4 flex-shrink-0" />
                {t.footer.facebook}
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center text-center sm:text-left text-gray-400 text-xs sm:text-sm gap-3 sm:gap-0">
            <p>{t.footer.copyright}</p>
            <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
              <a href="#" className="hover:text-[#DC8C00] transition-colors whitespace-nowrap">
                {t.footer.privacy}
              </a>
              <a href="#" className="hover:text-[#DC8C00] transition-colors whitespace-nowrap">
                {t.footer.terms}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
