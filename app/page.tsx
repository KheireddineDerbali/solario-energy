'use client'

import { LanguageProvider } from '@/lib/language-context'
import { PageContent } from '@/components/page-content'

export default function Page() {
  return (
    <LanguageProvider>
      <PageContent />
    </LanguageProvider>
  )
}
