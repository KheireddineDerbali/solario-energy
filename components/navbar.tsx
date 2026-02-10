'use client'

import { useLanguage } from '@/lib/language-context'
import { useTheme } from '@/lib/theme-context'
import type { Language } from '@/lib/translations'
import { Button } from '@/components/ui/button'
import { Menu, X, Moon, Sun, Globe } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useState } from 'react'

import Image from 'next/image'

export function Navbar() {
  const { t, language, setLanguage, dir } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { key: 'about', id: 'about' },
    { key: 'projects', id: 'projects' },
    { key: 'services', id: 'services' },
    { key: 'founder', id: 'founder' },
    { key: 'contact', id: 'contact' },
  ]

  const languages: { code: Language; label: string }[] = [
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' },
  ]

  const handleNavClick = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background dark:bg-[#0a0e27] shadow-lg border-b border-border dark:border-[#1a2642] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
            <Image
              src="/projects/logo-soloario.png"
              alt="Solario"
              width={48}
              height={48}
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
            />
            <span className="font-bold text-[#002850] dark:text-white text-lg sm:text-xl hidden sm:inline truncate transition-colors duration-300">
              Solario <span className="text-[#DC8C00]">Energy</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => handleNavClick(link.id)}
                className="text-gray-700 dark:text-gray-300 hover:text-[#002850] dark:hover:text-[#DC8C00] font-medium transition-colors"
              >
                {t.nav[link.key as keyof typeof t.nav]}
              </button>
            ))}
          </div>

          {/* Theme Toggle, Language Switcher + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-1.5 sm:p-2 rounded-lg bg-gray-100 dark:bg-[#1a2642] hover:bg-gray-200 dark:hover:bg-[#2a3652] transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5 text-[#DC8C00]" />
              )}
            </button>

            <div className="flex gap-1 sm:gap-2 border-l border-gray-200 dark:border-[#1a2642] pl-2 sm:pl-3">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gray-100 dark:bg-[#1a2642] hover:bg-gray-200 dark:hover:bg-[#2a3652]">
                    <Globe className="h-[1.2rem] w-[1.2rem] transition-all" />
                    <span className="sr-only">Toggle language</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {languages.map((lang) => (
                    <DropdownMenuItem key={lang.code} onClick={() => setLanguage(lang.code)}>
                      <span className={language === lang.code ? "font-bold" : ""}>
                        {lang.label}
                      </span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden flex-shrink-0" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200 dark:border-[#1a2642] space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => handleNavClick(link.id)}
                className="block w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#1a2642] rounded transition-colors"
              >
                {t.nav[link.key as keyof typeof t.nav]}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
