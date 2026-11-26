import type { Metadata } from 'next'

import { PageContainer } from '@/components/layout/PageContainer'
import { ProjectList } from '@/components/projects/ProjectList'
import { PageIntro } from '@/components/ui/PageIntro'
import { projects } from '@/lib/projects'

export const metadata: Metadata = {
  title: 'Projecten',
  description:
    'Professionele websites waaraan ik heb meegewerkt, met uitleg en screenshots.',
}

export default function ProjectsPage() {
  return (
    <main>
      <PageContainer>
        <PageIntro
          eyebrow="Projecten"
          title={
            <>
              Websites die ik <em className="text-signal">mee bouwde.</em>
            </>
          }
        >
          <p>
            Een selectie van professionele projecten voor PANORA en ENSGroup.
            Per project vind je een korte toelichting en een link naar de live
            website.
          </p>
        </PageIntro>

        <ProjectList projects={projects} />
      </PageContainer>
    </main>
  )
}
