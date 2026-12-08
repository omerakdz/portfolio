import Image from 'next/image'
import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

import { PageContainer } from '@/components/layout/PageContainer'
import { PageIntro } from '@/components/ui/PageIntro'
import { lesverslagen } from '@/lib/lesverslagen'

const lessonUpdates = [...lesverslagen]
  .sort((a, b) => a.nummer - b.nummer)
  .map((lesson) => ({
    ...lesson,
    availableDownloads: lesson.downloads.filter((download) => {
      const exists = existsSync(join(process.cwd(), 'public', download.href))
      if (!exists) console.warn(`Lesmateriaal niet gevonden: ${download.href}`)
      return exists
    }),
  }))

const dateFormatter = new Intl.DateTimeFormat('nl-BE', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export const metadata: Metadata = {
  title: 'Lesverslagen',
  description:
    'Terugblikken op IT-lessen voor jongeren, met uitleg, foto’s, video’s en lesmateriaal.',
}

export default function LessonReportsPage() {
  return (
    <main>
      <PageContainer>
        <PageIntro
          eyebrow="Vrijwilligerswerk · IT-lessen"
          title={
            <>
              Leren, ontdekken <em className="text-signal">en delen.</em>
            </>
          }
        >
          <p>
            Om de twee weken geef ik les. Soms gaat een les niet door,
            bijvoorbeeld omdat het bestuur iets organiseert of door
            persoonlijke omstandigheden. Hier vind je per les een verslag met
            foto’s, video’s en documenten zoals presentaties en werkbladen.
          </p>
        </PageIntro>

        {lessonUpdates.length > 0 ? (
          <div className="space-y-16 pb-16 md:space-y-24">
            {lessonUpdates.map((lesson) => (
              <article
                key={lesson.slug}
                id={lesson.slug}
                className="scroll-mt-24 border-t pt-6"
              >
                <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="font-serif text-3xl md:text-4xl">
                      {lesson.titel}
                    </h2>
                    <p className="mt-4 max-w-3xl border-l-2 border-signal pl-4 text-pretty text-lg font-medium leading-relaxed">
                      {lesson.ondertitel}
                    </p>
                  </div>
                  <time
                    dateTime={lesson.datum}
                    className="shrink-0 font-mono text-xs uppercase tracking-widest text-muted-foreground sm:pt-2"
                  >
                    {dateFormatter.format(new Date(`${lesson.datum}T00:00:00Z`))}
                  </time>
                </header>
                <div className="mt-6 max-w-3xl space-y-4 text-pretty leading-relaxed text-muted-foreground">
                  {lesson.samenvatting.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {lesson.fotos.length > 0 && (
                  <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                    {lesson.fotos.map((photo) => (
                      <li
                        key={photo.src}
                        className="relative aspect-[4/3] overflow-hidden border bg-muted"
                      >
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(min-width: 640px) 50vw, 100vw"
                          className="object-contain"
                        />
                      </li>
                    ))}
                  </ul>
                )}

                {lesson.videos.length > 0 && (
                  <ul className="mt-8 grid gap-6">
                    {lesson.videos.map((video) => (
                      <li key={video.src}>
                        <video
                          controls
                          preload="metadata"
                          aria-label={video.alt}
                          className="aspect-video w-full border bg-muted"
                        >
                          <source src={video.src} />
                          Je browser ondersteunt deze video niet.
                        </video>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {video.alt}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}

                {lesson.availableDownloads.length > 0 && (
                  <section
                    aria-label={`Lesmateriaal: ${lesson.titel}`}
                    className="mt-8"
                  >
                    <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      Lesmateriaal
                    </h3>
                    <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                      {lesson.availableDownloads.map((document) => (
                        <li key={document.href}>
                          <a
                            href={document.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-full items-center justify-between gap-4 border bg-card/50 px-4 py-3 transition-colors hover:bg-muted"
                          >
                            <span className="text-sm">{document.label}</span>
                            <span className="flex shrink-0 items-center gap-2 font-mono text-xs text-muted-foreground">
                              {{ pdf: 'PDF', pptx: 'PowerPoint', docx: 'Word' }[document.type]}
                              <ArrowUpRight className="size-4" aria-hidden="true" />
                              <span className="sr-only">(opent in een nieuw tabblad)</span>
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </article>
            ))}
          </div>
        ) : (
          <section
            aria-labelledby="first-report-heading"
            className="grid gap-8 border-t py-10 md:grid-cols-12 md:py-14"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground md:col-span-3 md:pt-2">
              Lesverslagen
            </p>
            <div className="md:col-span-8 md:col-start-5">
              <p className="font-mono text-xs uppercase tracking-widest text-signal">
                Eerste verslag volgt
              </p>
              <h2
                id="first-report-heading"
                className="mt-3 font-serif text-3xl md:text-4xl"
              >
                Een kijkje in de les.
              </h2>
              <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                Hier lees je per les wat we hebben besproken en geleerd. Ik
                voeg waar mogelijk foto’s, video’s en lesmateriaal toe, zodat
                je een indruk krijgt van de activiteiten en de inhoud.
              </p>
              <p className="mt-6 border-l-2 border-signal pl-5 text-sm leading-relaxed text-muted-foreground">
                Beelden van leerlingen deel ik alleen met de nodige toestemming
                en aandacht voor hun privacy.
              </p>
            </div>
          </section>
        )}
      </PageContainer>
    </main>
  )
}
