import { ProjectDetails } from '@/components/projects/ProjectDetails'
import { ProjectImage } from '@/components/projects/ProjectImage'
import { ProjectLinks } from '@/components/projects/ProjectLinks'
import type { Project } from '@/lib/types'

interface ProjectItemProps {
  project: Project
  number: number
}

export function ProjectItem({ project, number }: ProjectItemProps) {
  const headingId = `${project.slug}-heading`

  return (
    <article
      id={project.slug}
      aria-labelledby={headingId}
      className="group/project scroll-mt-24 border-t pt-5"
    >
      <p className="flex justify-between font-mono text-xs uppercase tracking-widest text-muted-foreground">
        <span>
          <span className="text-signal">Project</span>{' '}
          {String(number).padStart(2, '0')}
        </span>
        <span>
          {project.category}
          {project.year && ` · ${project.year}`}
        </span>
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-12 md:gap-10">
        {project.video ? (
          <div className="relative aspect-video overflow-hidden border bg-muted md:col-span-12">
            <video
              controls
              playsInline
              preload="none"
              aria-label={`Video van ${project.title}`}
              className="size-full object-contain"
            >
              <source src={project.video} type="video/mp4" />
              Je browser ondersteunt deze video niet.
            </video>
          </div>
        ) : project.image && project.imageAlt ? (
          <ProjectImage
            src={project.image}
            alt={project.imageAlt}
            priority={number === 1}
            sizes="(min-width: 1152px) 1072px, 100vw"
            className="md:col-span-12"
          />
        ) : null}

        <div className="flex flex-col md:col-span-12 md:grid md:grid-cols-12 md:gap-10">
          <header className="md:col-span-5">
            <h2
              id={headingId}
              className="text-balance font-serif text-3xl leading-tight md:text-4xl"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">{project.role}</p>
          </header>

          <div
            className="mt-5 flex flex-col gap-6 md:col-span-6 md:col-start-7 md:mt-0"
          >
            <p className="text-pretty leading-relaxed">{project.summary}</p>

            {(project.details?.length ||
              project.highlights?.length ||
              project.note) && (
              <ProjectDetails
                paragraphs={project.details ?? []}
                highlights={project.highlights}
                highlightsHeading={project.highlightsHeading}
                noteLabel={project.noteLabel}
                note={project.note}
              />
            )}

            {project.technologies.length > 0 && (
              <dl className="border-t pt-4 text-sm">
                <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Gemaakt met
                </dt>
                <dd className="mt-2">{project.technologies.join(' · ')}</dd>
              </dl>
            )}

            <ProjectLinks
              liveUrl={project.liveUrl}
              githubUrl={project.githubUrl}
            />
          </div>
        </div>
      </div>
    </article>
  )
}
