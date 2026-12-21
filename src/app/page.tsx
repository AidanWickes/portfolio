import Link from 'next/link'

import { buttonVariants } from '@/components/atoms/Button'
import { Icon } from '@/components/atoms/Icon'
import { ContactCta } from '@/components/organisms/ContactCta'
import { Hero } from '@/components/organisms/Hero'
import { ProjectCard } from '@/components/organisms/ProjectCard'
import { projects } from '@/lib/projects'

export default function Home() {
    return (
        <>
            <Hero />
            <section
                aria-labelledby="selected-work"
                className="flex flex-col gap-5 pb-14 lg:gap-10 lg:pt-10 lg:pb-30"
            >
                {/* Caption sits above the heading on mobile, to its right on desktop */}
                <div className="flex flex-col gap-5 lg:flex-row-reverse lg:items-end lg:justify-between">
                    <p className="font-mono text-mono-s text-ink-500 uppercase">
                        {String(projects.length).padStart(2, '0')} Projects ·
                        Personal
                    </p>
                    <h2
                        id="selected-work"
                        className="text-[40px]/[44px] font-bold tracking-[-2px] lg:text-display-l"
                    >
                        Selected work
                    </h2>
                </div>
                <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
                    {projects.map((project, i) => (
                        <ProjectCard
                            key={project.title}
                            index={i + 1}
                            {...project}
                        />
                    ))}
                </div>
                <Link
                    href="/projects"
                    className={buttonVariants({
                        kind: 'secondary',
                        className: 'self-start lg:hidden',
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
