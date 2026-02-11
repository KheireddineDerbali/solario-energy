'use client'

import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { WhoWeAre } from '@/components/who-we-are'
import { Statistics } from '@/components/statistics'
import { ProjectsGallery } from '@/components/projects-gallery'
import { Founder } from '@/components/founder'
import { WhyChooseUs } from '@/components/why-choose-us'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export function PageContent() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhoWeAre />
      <About />
      <Statistics />
      <ProjectsGallery />
      <Founder />
      <WhyChooseUs />
      <Contact />
      <Footer />
    </>
  )
}
