'use client'

import { Minus, Plus } from 'lucide-react'
import { useId, useState } from 'react'

import { cn } from '@/lib/utils'

interface ProjectDetailsProps {
  paragraphs: string[]
  highlights?: { title: string; description: string }[]
  highlightsHeading?: string
  noteLabel?: string
  note?: string
}

export function ProjectDetails({
  paragraphs,
  highlights,
  highlightsHeading,
  noteLabel,
  note,
}: ProjectDetailsProps) {
  const [isOpen, setIsOpen] = useState(false)
  const contentId = useId()
  const highlightsId = useId()

  return (
    <div>
      <div
        id={contentId}
        inert={!isOpen}
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-500 ease-out',
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <div className="space-y-4 pb-5 pt-1 leading-relaxed text-muted-foreground">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {highlights && highlights.length > 0 && (
              <section aria-labelledby={highlightsId}>
                <h3
                  id={highlightsId}
                  className="mb-3 font-medium text-foreground"
                >
                  {highlightsHeading ?? 'Belangrijkste implementaties'}
                </h3>
                <ul className="list-disc space-y-2 pl-5 marker:text-signal">
                  {highlights.map((highlight) => (
                    <li key={highlight.title}>
                      <strong className="text-foreground">
                        {highlight.title}:
                      </strong>{' '}
                      {highlight.description}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {note && (
              <p className="border-l-2 border-signal pl-4 text-sm">
                <strong className="text-foreground">
                  {noteLabel ?? 'Opmerking'}:
                </strong>{' '}
                {note}
              </p>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
      >
        {isOpen ? (
          <Minus className="size-3.5" aria-hidden="true" />
        ) : (
          <Plus className="size-3.5" aria-hidden="true" />
        )}
        {isOpen ? 'Minder tonen' : 'Lees meer'}
      </button>
    </div>
  )
}
