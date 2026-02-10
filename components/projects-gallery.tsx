'use client'

import { useLanguage } from '@/lib/language-context'
import Image from 'next/image'

interface Project {
  id: number
  title_fr: string
  title_en: string
  title_ar: string
  desc_fr: string
  desc_en: string
  desc_ar: string
  image: string
}

const projects: Project[] = [
  {
    id: 1,
    title_fr: 'Résidence à Sfax',
    title_en: 'Sfax Residence',
    title_ar: 'مسكن بصفاقس',
    desc_fr: 'Installation complète sur toit résidentiel',
    desc_en: 'Complete installation on residential roof',
    desc_ar: 'تثبيت كامل على سقف سكني',
    image: '/projects/project1.jpg',
  },
  {
    id: 2,
    title_fr: 'Bâtiment Commercial',
    title_en: 'Commercial Building',
    title_ar: 'مبنى تجاري',
    desc_fr: 'Système haute capacité pour entreprise',
    desc_en: 'High capacity system for business',
    desc_ar: 'نظام عالي الطاقة للأعمال التجارية',
    image: '/projects/project2.jpg',
  },
  {
    id: 3,
    title_fr: 'Ferme Agricole',
    title_en: 'Agricultural Farm',
    title_ar: 'مزرعة زراعية',
    desc_fr: 'Panneaux pour exploitation agricole',
    desc_en: 'Panels for agricultural operation',
    desc_ar: 'ألواح للعمليات الزراعية',
    image: '/projects/project3.jpg',
  },
  {
    id: 4,
    title_fr: 'Immeuble de Bureaux',
    title_en: 'Office Building',
    title_ar: 'مبنى مكاتب',
    desc_fr: 'Énergie durable pour bureaux modernes',
    desc_en: 'Sustainable energy for modern offices',
    desc_ar: 'طاقة مستدامة لمكاتب حديثة',
    image: '/projects/project4.jpg',
  },
  {
    id: 5,
    title_fr: 'Maison Écologique',
    title_en: 'Eco House',
    title_ar: 'منزل صديق للبيئة',
    desc_fr: 'Habitation 100% autonome énergétiquement',
    desc_en: '100% energy autonomous home',
    desc_ar: 'منزل مستقل تماماً من الناحية الطاقية',
    image: '/projects/project5.jpg',
  },
  {
    id: 6,
    title_fr: 'École Primaire',
    title_en: 'Primary School',
    title_ar: 'مدرسة ابتدائية',
    desc_fr: 'Réduction des coûts énergétiques scolaires',
    desc_en: 'Reduced school energy costs',
    desc_ar: 'تقليل تكاليف الطاقة بالمدارس',
    image: '/projects/project6.jpg',
  },
]

export function ProjectsGallery() {
  const { t, language, dir } = useLanguage()

  const getTitle = (project: Project) => {
    if (language === 'fr') return project.title_fr
    if (language === 'en') return project.title_en
    return project.title_ar
  }

  const getDesc = (project: Project) => {
    if (language === 'fr') return project.desc_fr
    if (language === 'en') return project.desc_en
    return project.desc_ar
  }

  return (
    <section id="projects" className="py-20 md:py-32 bg-white dark:bg-[#0a0e27] px-4 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#002850] dark:text-white mb-4 transition-colors duration-300">{t.gallery.title}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 transition-colors duration-300">{t.gallery.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 dark:bg-[#1a2642] border dark:border-[#2a3652]">
              {/* Image */}
              <div className="relative w-full h-64 overflow-hidden bg-gray-200 dark:bg-gray-800">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={getTitle(project)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6 bg-white dark:bg-[#1a2642] transition-colors duration-300">
                <h3 className="text-xl font-bold text-[#002850] dark:text-white mb-2 group-hover:text-[#145078] dark:group-hover:text-[#DC8C00] transition-colors">
                  {getTitle(project)}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors">{getDesc(project)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
