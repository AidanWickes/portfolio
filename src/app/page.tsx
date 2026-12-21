import Link from 'next/link'

import { buttonVariants } from '@/components/atoms/Button'
import { Icon } from '@/components/atoms/Icon'
import { ContactCta } from '@/components/organisms/ContactCta'
import { Hero } from '@/components/organisms/Hero'
import { ProjectCard } from '@/components/organisms/ProjectCard'
import { projects } from '@/lib/projects'

// Rebuilt daily, so the years in industry tick over each January
export const revalidate = 86400

export default function Home() {
    return (
        <>
            <Hero />
            <section className="flex flex-col gap-5 pb-14 lg:gap-10 lg:pt-10 lg:pb-30">
                {/* Caption sits above the heading on mobile, to its right on desktop */}
                <div className="flex reveal flex-col gap-5 lg:flex-row-reverse lg:items-end lg:justify-between">
                    <p className="font-mono text-mono-s text-ink-500 uppercase">
                        {String(projects.length).padStart(2, '0')} Projects ·
                        Personal
                    </p>
                    <h2 className="text-display-s lg:text-display-l">
                        Selected work
                    </h2>
                </div>
                <ul className="grid gap-5 lg:grid-cols-2 lg:gap-8">
                    {/* The first two; the rest are on /projects */}
                    {projects.slice(0, 2).map((project, i) => (
                        <li key={project.title} className="reveal">
                            <ProjectCard index={i + 1} {...project} />
                        </li>
                    ))}
                </ul>
                <Link
                    href="/projects"
                    className={buttonVariants({
                        kind: 'secondary',
                        className: 'reveal self-start lg:hidden',
                    })}
                >
                    All projects <Icon name="arrow-up-right" />
                </Link>
            </section>
            <div className="mb-12 lg:mb-16">
                <ContactCta />
            </div>
        </>
    )
}
