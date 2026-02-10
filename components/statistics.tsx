'use client'

import { useLanguage } from '@/lib/language-context'
import { useEffect, useRef, useState } from 'react'

interface Stat {
  key: 'projects' | 'clients' | 'experience'
  label: string
  value: number
  suffix: string
}

function Counter({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const counterRef = useRef(null)
  const hasStarted = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true
          let currentCount = 0
          const increment = target / (duration / 16)
          const interval = setInterval(() => {
            currentCount += increment
            if (currentCount >= target) {
              setCount(target)
              clearInterval(interval)
            } else {
              setCount(Math.floor(currentCount))
            }
          }, 16)
          return () => clearInterval(interval)
        }
      },
      { threshold: 0.1 }
    )

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current)
      }
    }
  }, [target, duration])

  return <span ref={counterRef}>{count.toLocaleString()}</span>
}

export function Statistics() {
  const { t } = useLanguage()

  const stats: Stat[] = [
    {
      key: 'projects',
      label: t.stats.projects,
      value: 50,
      suffix: '+',
    },
    {
      key: 'clients',
      label: t.stats.clients,
      value: 50,
      suffix: '+',
    },
    {
      key: 'experience',
      label: t.stats.experience,
      value: 4,
      suffix: '',
    },
  ]

  return (
    <section id="services" className="py-20 md:py-32 bg-gradient-to-r from-[#002850] to-[#145078] dark:from-[#0a0e27] dark:to-[#1a2642] text-white px-4 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t.stats.title}</h2>
          <p className="text-xl text-gray-200">{t.stats.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div
              key={stat.key}
              className="text-center p-8 bg-white bg-opacity-10 rounded-lg backdrop-blur-sm hover:bg-opacity-20 transition-all duration-300"
            >
              <div className="text-5xl md:text-6xl font-bold mb-2 text-[#DCA000]">
                <Counter target={stat.value} />
                {stat.suffix}
              </div>
              <p className="text-lg text-gray-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
