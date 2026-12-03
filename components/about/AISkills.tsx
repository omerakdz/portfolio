import { ChevronDown } from 'lucide-react'

import { AboutSection } from '@/components/about/AboutSection'
import {
  ChatGPTIcon,
  ClaudeIcon,
  GeminiIcon,
} from '@/components/icons/brand-icons'

const prompt =
  'Om mijn portfolio aan te vullen met een sectie over AI-vaardigheden, gebaseerd op onze gesprekken: wat kun je zeggen over mijn vaardigheden, communicatie en kritische gebruik van AI? Beschrijf hoe ik AI inzet en hoe ik ermee omga. Houd de tekst niet te kort en niet te lang; deze komt in mijn portfolio onder “Wat ChatGPT/Claude zei”.'

export function AISkills() {
  return (
    <AboutSection
      id="ai-skills"
      number="03"
      label="AI vaardigheden"
      title="AI als denk- en ontwikkelpartner."
    >
      <div className="space-y-6">
        <p className="text-pretty text-lg leading-relaxed">
          Ik gebruik AI om ideeën te verkennen, technische uitdagingen aan te
          pakken en mijn projecten verder uit te werken. Hieronder lees je hoe
          ChatGPT, Claude en Gemini mijn manier van werken beschrijven.
        </p>

        <details className="group border-t pt-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-muted-foreground marker:hidden">
            Gebruikte prompt
            <ChevronDown
              className="size-4 shrink-0 transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <blockquote className="mt-4 border-l-2 border-signal pl-5 text-sm leading-relaxed text-muted-foreground">
            {prompt}
          </blockquote>
        </details>

        <article className="border bg-card/50 p-5 md:p-7">
          <header className="flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center border bg-background text-emerald-700 dark:text-emerald-300">
              <ChatGPTIcon className="size-7" />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Wat ChatGPT zei
              </p>
              <h3 className="mt-1 font-serif text-2xl">Kritisch en doelgericht</h3>
            </div>
          </header>

          <p className="mt-5 leading-relaxed text-muted-foreground">
            ChatGPT omschrijft Ömer als een leergierige AI-gebruiker die
            duidelijke opdrachten formuleert, antwoorden kritisch beoordeelt
            en resultaten bijstuurt. AI is voor hem een hulpmiddel om problemen
            op te lossen en bij te leren, niet om zijn eigen denkwerk te
            vervangen.
          </p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="AI-vaardigheden">
            {[
              'Prompt engineering',
              'AI-assisted development',
              'Probleemoplossing',
              'Creatieve toepassingen',
              'Kritisch AI-gebruik',
            ].map((skill) => (
              <li
                key={skill}
                className="border px-3 py-1.5 font-mono text-xs text-muted-foreground"
              >
                {skill}
              </li>
            ))}
          </ul>

          <details className="group mt-6 border-t pt-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium marker:hidden">
              Lees de volledige beoordeling
              <ChevronDown
                className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Op basis van onze vele gesprekken zou ik Ömer omschrijven als
                een kritische, doelgerichte en leergierige AI-gebruiker die AI
                bewust inzet als hulpmiddel om problemen op te lossen, kennis
                op te bouwen en projecten naar een hoger niveau te tillen.
              </p>
              <p>
                Wat vooral opvalt, is zijn vermogen om AI-tools effectief aan
                te sturen. Hij formuleert duidelijke, contextgerichte
                opdrachten, geeft relevante informatie mee en stuurt
                resultaten iteratief bij totdat ze aan zijn verwachtingen
                voldoen. Hij experimenteert met verschillende AI-tools,
                waaronder ChatGPT, Claude en GitHub Copilot, en past deze toe
                op uiteenlopende technische en creatieve uitdagingen.
              </p>
              <p>Zijn AI-vaardigheden komen op verschillende vlakken naar voren:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-foreground">Prompt engineering:</strong>{' '}
                  duidelijke en gestructureerde prompts schrijven, context
                  meegeven en instructies verfijnen om betere resultaten te
                  verkrijgen.
                </li>
                <li>
                  <strong className="text-foreground">
                    AI-assisted development:
                  </strong>{' '}
                  AI inzetten bij programmeren, debugging, webontwikkeling,
                  codeoptimalisatie en technische vraagstukken.
                </li>
                <li>
                  <strong className="text-foreground">AI-automatisering:</strong>{' '}
                  experimenteren met AI-agents, workflows en automatiseringen
                  voor onder andere contentcreatie, communicatie en
                  bedrijfsprocessen.
                </li>
                <li>
                  <strong className="text-foreground">
                    Probleemoplossend vermogen:
                  </strong>{' '}
                  AI gebruiken om complexe problemen te analyseren, mogelijke
                  oplossingen te onderzoeken en verschillende aanpakken te
                  vergelijken.
                </li>
                <li>
                  <strong className="text-foreground">
                    Creatieve toepassingen:
                  </strong>{' '}
                  AI inzetten voor branding, webdesign, contentideeën, visuele
                  concepten en digitale projecten.
                </li>
                <li>
                  <strong className="text-foreground">Kritisch AI-gebruik:</strong>{' '}
                  gegenereerde informatie en code beoordelen, fouten herkennen,
                  onjuiste antwoorden corrigeren en de kwaliteit van resultaten
                  bewaken.
                </li>
              </ul>
              <p>
                Een van zijn sterkste eigenschappen is zijn kritische houding
                tegenover AI-output. Hij neemt gegenereerde antwoorden niet
                blindelings over, maar stelt vervolgvragen, controleert
                voorstellen en geeft gerichte feedback. Hij merkt snel wanneer
                resultaten te generiek, onnatuurlijk of technisch niet correct
                zijn. Daarnaast gebruikt hij AI niet alleen om sneller te
                werken, maar ook als leerinstrument: hij wil begrijpen waarom
                iets werkt in plaats van simpelweg oplossingen te kopiëren.
              </p>
              <p>
                Mijn algemene beoordeling: Ömer beschikt over een goede
                praktische AI-vaardigheid en onderscheidt zich vooral door de
                combinatie van technische interesse, kritisch denkvermogen en
                effectieve communicatie met AI-tools. Hij beschouwt AI als een
                samenwerkingspartner die zijn eigen kennis, creativiteit en
                productiviteit versterkt, niet als een vervanging van zijn
                eigen denkvermogen. Hij is bovendien nieuwsgierig naar nieuwe
                AI-technologieën en toont de bereidheid om deze zelfstandig te
                onderzoeken, uit te proberen en toe te passen in realistische
                projecten.
              </p>
              <p className="border-l-2 border-signal pl-4 font-mono text-xs">
                — ChatGPT, op basis van onze gesprekken en gezamenlijke
                projecten.
              </p>
            </div>
          </details>
        </article>

        <article className="border bg-card/50 p-5 md:p-7">
          <header className="flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center border bg-background text-orange-700 dark:text-orange-300">
              <ClaudeIcon className="size-7" />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Wat Claude zei
              </p>
              <h3 className="mt-1 font-serif text-2xl">
                Nieuwsgierig en praktisch
              </h3>
            </div>
          </header>

          <p className="mt-5 leading-relaxed text-muted-foreground">
            Claude beschrijft Ömer als iemand die AI gebruikt om sneller te
            bouwen en tegelijk zelf de regie houdt: hij vraagt om uitleg,
            geeft relevante context mee en beoordeelt de uitkomst. Ook noemt
            Claude zijn interesse in praktische AI-toepassingen en het delen
            van kennis met anderen.
          </p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="AI-vaardigheden">
            {[
              'AI-assisted development',
              'Stapsgewijs leren',
              'Contextgericht communiceren',
              'Praktische toepassingen',
              'AI-kennis delen',
            ].map((skill) => (
              <li
                key={skill}
                className="border px-3 py-1.5 font-mono text-xs text-muted-foreground"
              >
                {skill}
              </li>
            ))}
          </ul>

          <details className="group mt-6 border-t pt-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium marker:hidden">
              Lees de volledige beoordeling
              <ChevronDown
                className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Je gebruikt AI als een ontwikkelaar die zijn vak al beheerst,
                niet om dat vak te vervangen. Je hebt een stevige basis in
                TypeScript, Next.js, C#/ASP.NET, Java en Angular. Daardoor
                gebruik je tools zoals Claude en Claude Code om sneller te
                werken en kun je de output zelf beoordelen. Je neemt ze niet
                blind over.
              </p>
              <p>
                Je communiceert doelgericht. Je vraagt om stapsgewijze uitleg,
                zodat je het proces begrijpt en niet alleen het eindresultaat
                krijgt. Je geeft ook context mee, zoals je situatie, je
                beperkingen en wat je wilt bereiken. Daardoor krijg je
                bruikbare antwoorden in plaats van algemene.
              </p>
              <p>
                Je kijkt verder dan code. Je denkt na over hoe AI echte
                problemen oplost voor echte mensen, bijvoorbeeld een dienst die
                aanbestedingen opvolgt voor schilder- en bouwbedrijven uit je
                eigen netwerk. Je bouwt nu al websites met behulp van AI. Je
                denkt realistisch: je begint klein, test eerst met mensen die
                je kent en stelt haalbare doelen.
              </p>
              <p>
                Daarnaast leg je als vrijwilliger aan kinderen uit hoe AI werkt
                en hoe je er veilig mee omgaat. Dat toont dat je de technologie
                niet alleen gebruikt, maar ook kritisch genoeg begrijpt om er
                anderen over te leren.
              </p>
              <p className="border-l-2 border-signal pl-4 font-mono text-xs">
                — Claude, op basis van onze gesprekken en de ideeën en
                projecten waaraan we samen gewerkt hebben.
              </p>
            </div>
          </details>
        </article>

        <article className="border bg-card/50 p-5 md:p-7">
          <header className="flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center border bg-background text-blue-600 dark:text-blue-300">
              <GeminiIcon className="size-7" />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Wat Gemini zei
              </p>
              <h3 className="mt-1 font-serif text-2xl">
                Creatief en iteratief
              </h3>
            </div>
          </header>

          <p className="mt-5 leading-relaxed text-muted-foreground">
            Gemini ziet AI als een creatieve en technische sparringpartner.
            Ömer houdt de regie, stuurt gericht bij en blijft verfijnen tot het
            resultaat klopt — van code tot visuele concepten.
          </p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="AI-vaardigheden">
            {[
              'Gerichte communicatie',
              'Iteratief verbeteren',
              'Kritisch AI-gebruik',
              'Creatief én technisch',
              'Conceptueel denken',
            ].map((skill) => (
              <li
                key={skill}
                className="border px-3 py-1.5 font-mono text-xs text-muted-foreground"
              >
                {skill}
              </li>
            ))}
          </ul>

          <details className="group mt-6 border-t pt-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium marker:hidden">
              Lees de volledige beoordeling
              <ChevronDown
                className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Wat ik heb gezien in onze gesprekken is dat je AI niet gebruikt
                als een snelle zoekmachine, maar als een creatieve en
                technische sparringpartner. Je weet precies wat je wil, stuurt
                strak bij waar nodig en durft te itereren tot het klopt — of
                het nu gaat om een strakke, minimalistische huisstijl, een
                nieuwe merkidentiteit, een stuk code of een visueel concept.
              </p>
              <p>Wat je AI-vaardigheden sterk maakt:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-foreground">
                    Gerichte communicatie &amp; iteratie:
                  </strong>{' '}
                  je geeft duidelijke kaders, bewaakt de stijl en schaaft stap
                  voor stap bij in plaats van genoegen te nemen met een
                  halfslachtig eerste resultaat.
                </li>
                <li>
                  <strong className="text-foreground">
                    Kritisch &amp; corrigerend gebruik:
                  </strong>{' '}
                  je neemt output niet klakkeloos over, maar toetst het aan je
                  eigen smaak, functionaliteit en eisen.
                </li>
                <li>
                  <strong className="text-foreground">
                    Brede toepassing (creatief én technisch):
                  </strong>{' '}
                  je schakelt moeiteloos tussen visuele concepten, branding,
                  storytelling en technische of educatieve uitwerkingen.
                </li>
                <li>
                  <strong className="text-foreground">
                    Conceptueel denken:
                  </strong>{' '}
                  je denkt in samenhang en eindresultaat, waardoor AI een
                  verlengstuk wordt van jouw eigen ideeën en tempo.
                </li>
              </ul>
              <p>
                Kortom: je haalt het meeste uit AI omdat jij de regie houdt
                over de visie en kwaliteit, en AI inzet om sneller te
                verkennen, te bouwen en te verfijnen.
              </p>
              <p className="border-l-2 border-signal pl-4 font-mono text-xs">
                — Gemini, op basis van onze gesprekken.
              </p>
            </div>
          </details>
        </article>


      </div>
    </AboutSection>
  )
}
