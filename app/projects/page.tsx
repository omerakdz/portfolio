import type { Metadata } from 'next'

import { PageContainer } from '@/components/layout/PageContainer'
import { ProjectList } from '@/components/projects/ProjectList'
import { PageIntro } from '@/components/ui/PageIntro'
import { projects } from '@/lib/projects'

export const metadata: Metadata = {
  title: 'Projecten',
  description:
    'Websites en interactieve projecten waaraan ik heb meegewerkt, met uitleg en screenshots.',
}

export default function ProjectsPage() {
  return (
    <main>
      <PageContainer>
        <PageIntro
          eyebrow="Projecten"
          title={
            <>
              Websites en digitale projecten die ik{' '}
              <em className="text-signal">mee bouwde.</em>
            </>
          }
        >
          <p>
            Een selectie van websites en interactieve projecten. Per project
            lees je wat het doet, welke onderdelen ik bouwde en wat de huidige
            status is.
          </p>
        </PageIntro>

        <ProjectList projects={projects} />
      </PageContainer>
    </main>
  )
}
