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
          Op deze portfolio laat ik mijn projecten en vaardigheden zien.
          Daar vertel ik kort wat bv. de websites doen en toon ik een beeld van het
          resultaat.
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
          Ik rond mijn laatste vak af werk als student in een fabriek en blijf ondertussen mijn portfolio verder uitwerken.
          Ben nu ook 2-3 maanden bezig met vrijwilligerswerk: les geven aan kinderen rond de 10 jaar over computers en het internet (meer informatie vind je bij .5 en of van boven bij "vrijwilligerswerk".).
        </p>
      </aside>
    </AboutSection>
  )
}
