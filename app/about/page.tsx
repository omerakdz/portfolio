import type { Metadata } from 'next'
import { ArrowDownRight } from 'lucide-react'

import { AISkills } from '@/components/about/AISkills'
import { TechStack } from '@/components/about/TechStack'
import { Volunteering } from '@/components/about/Volunteering'
import { WhoIAm } from '@/components/about/WhoIAm'
import { WorkApproach } from '@/components/about/WorkApproach'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageIntro } from '@/components/ui/PageIntro'

const aboutSections = [
  { id: 'who-i-am', number: '01', title: 'Wie ik ben' },
  { id: 'what-i-work-with', number: '02', title: 'Vaardigheden' },
  { id: 'ai-skills', number: '03', title: 'AI-vaardigheden' },
  { id: 'how-i-work', number: '04', title: 'Hoe ik werk' },
  { id: 'community', number: '05', title: 'Vrijwilligerswerk' },
]

export const metadata: Metadata = {
  title: 'Over mij',
  description:
    'Wie ik ben, waar ik mee werk en hoe ik te werk ga als ik iets bouw.',
}

export default function AboutPage() {
  return (
    <main>
      <PageContainer>
        <PageIntro
          eyebrow="Over mij"
          title={
            <>
              Nieuwsgierig van aard, <em className="text-signal">zorgvuldig</em>{' '}
              uit gewoonte.
            </>
          }
        >
          <p>
            Wat meer over mij: hoe ik hier terechtkwam, waar ik mee werk en wat
            ik belangrijk vind als ik iets bouw.
          </p>
        </PageIntro>

        <nav
          aria-label="Overzicht van de onderdelen op deze pagina"
          className="border-y py-5"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Op deze pagina
          </p>
          <ol className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {aboutSections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="group flex h-full min-h-16 items-center gap-3 border bg-card/40 p-3 transition-colors hover:bg-muted"
                >
                  <span className="font-mono text-xs text-signal">
                    {section.number}
                  </span>
                  <span className="text-sm">{section.title}</span>
                  <ArrowDownRight
                    className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <WhoIAm />
        <TechStack />
        <AISkills />
        <WorkApproach />
        <Volunteering />
      </PageContainer>
    </main>
  )
}
