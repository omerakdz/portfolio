import { AboutSection } from '@/components/about/AboutSection'

export function WhoIAm() {
  return (
    <AboutSection
      id="who-i-am"
      number="01"
      label="Wie ik ben"
      title="Een student die graag dingen bouwt die werken."
    >
      <div className="space-y-6 text-pretty text-lg leading-relaxed">
        <p className="font-serif text-2xl leading-snug">
          Ik ben Ömer Akdeniz, 22 jaar, en geboren op 12 augustus 2004 in Lier,
          België. Ik studeer Graduaat Programmeren aan AP Hogeschool.
        </p>
        <p>
          Ik zit in mijn laatste jaar en heb nog één vak af te ronden. Na de
          examens in januari 2027 rond ik mijn opleiding af.
        </p>
        <p className="text-muted-foreground">
          Op deze portfolio laat ik mijn projecten en vaardigheden zien. Ik
          licht toe wat de websites doen en toon hoe het resultaat eruitziet.
          Ik ben op zoek naar werk waar ik als programmeur kan bijdragen en
          blijven groeien.
        </p>
      </div>

      <aside
        aria-labelledby="currently-heading"
        className="mt-12 border-l-2 border-signal pl-5"
      >
        <h3
          id="currently-heading"
          className="font-mono text-xs uppercase tracking-widest text-muted-foreground"
        >
          Momenteel
        </h3>
        <p className="mt-3 leading-relaxed">
          Ik rond mijn laatste vak af en werk daarnaast als jobstudent in een
          fabriek. Sinds 2 à 3 maanden geef ik vrijwilligerslessen aan kinderen
          van ongeveer 10 jaar over computers en het internet. Ik ben op zoek
          naar werk waar ik mijn programmeervaardigheden kan inzetten en
          verder ontwikkelen. Meer over de lessen lees je bij{' '}
          <a className="link-underline" href="#community">
            vrijwilligerswerk
          </a>
          .
        </p>
      </aside>
    </AboutSection>
  )
}
