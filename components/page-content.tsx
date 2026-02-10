'use client'

import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Statistics } from '@/components/statistics'
import { ProjectsGallery } from '@/components/projects-gallery'
import { Founder } from '@/components/founder'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export function PageContent() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Statistics />
      <ProjectsGallery />
      <Founder />
      <Contact />
      <Footer />
    </>
  )
}
