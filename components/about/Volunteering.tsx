import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { AboutSection } from '@/components/about/AboutSection'
import { VolunteeringItem } from '@/components/about/VolunteeringItem'
import { volunteeringEntries } from '@/lib/about'

export function Volunteering() {
  return (
    <AboutSection
      id="community"
      number="05"
      label="Naast het programmeren"
      title="Vrijwilligerswerk."
    >
      <p className="text-pretty text-lg leading-relaxed">
        Om de twee weken geef ik jongeren digitale vaardigheden mee en help ik
        hen veilig en verantwoord met technologie om te gaan. Soms gaat een les
        niet door, bijvoorbeeld wanneer het bestuur een activiteit organiseert
        of door persoonlijke omstandigheden.
      </p>

      {volunteeringEntries.length > 0 ? (
        <ul className="mt-10 space-y-10">
          {volunteeringEntries.map((entry) => (
            <li key={`${entry.organization}-${entry.period}`}>
              <VolunteeringItem entry={entry} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 border-l-2 border-signal pl-5 text-muted-foreground">
          Als vrijwilliger geef ik jongeren rond de 10 jaar op een interactieve en toegankelijke manier IT-lessen. Tijdens deze lessen maken ze kennis met de brede wereld van computers en technologie. Onderwerpen zijn onder andere computeronderdelen, leren typen, internet, sociale media, digitale voetafdrukken, online veiligheid, wachtwoorden, AI en basisvaardigheden zoals bestanden en mappen beheren. Daarnaast ontdekken ze leuke en creatieve mogelijkheden van computers. Het doel is om jongeren digitaal vaardiger, zelfstandiger en bewuster te maken.
        </p>
      )}

      <Link
        href="/lesverslagen"
        className="group mt-8 inline-flex items-center gap-2 text-sm"
      >
        <span className="link-underline">Bekijk de lesverslagen</span>
        <ArrowRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </AboutSection>
  )
}
