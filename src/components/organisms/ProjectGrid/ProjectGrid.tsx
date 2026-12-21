'use client'

import { cx } from 'cva'
import { useState } from 'react'

import { tagVariants } from '@/components/atoms/Tag'
import { ProjectCard } from '@/components/organisms/ProjectCard'
import type { projects as allProjects } from '@/lib/projects'

type Project = (typeof allProjects)[number]

const filters = [
    { kind: 'web', label: 'Web' },
    { kind: 'mobile', label: 'Mobile' },
] as const

/** The filter pills and project cards on /projects. Cards keep their number when filtered. */
export const ProjectGrid = ({ projects }: { projects: Project[] }) => {
    const [kind, setKind] = useState<Project['kind'] | null>(null)
    const shown = projects.filter((p) => !kind || p.kind === kind).length
    const pills = [
        {
            kind: null,
            label: `All · ${String(projects.length).padStart(2, '0')}`,
        },
        ...filters,
    ]

    return (
        <>
            <div
                role="group"
                aria-label="Filter projects"
                className="flex flex-wrap gap-2 pb-8 lg:gap-3 lg:pb-10"
            >
                {pills.map((pill) => {
                    const selected = pill.kind === kind
                    return (
                        <button
                            key={pill.label}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setKind(pill.kind)}
                            className={tagVariants({
                                kind: selected ? 'volt' : 'outline',
                                className: cx(
                                    'relative isolate cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt',
                                    !selected &&
                                        'before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-current before:opacity-0 before:transition-opacity before:duration-350 before:ease-out-expo hocus:before:opacity-8'
                                ),
                            })}
                        >
                            {pill.label}
                        </button>
                    )
                })}
            </div>
            <p aria-live="polite" className="sr-only">
                {shown === 1 ? '1 project' : `${shown} projects`}
            </p>
            <ul className="grid gap-5 lg:grid-cols-2 lg:gap-8">
                {projects.map(
                    ({ kind: projectKind, ...project }, i) =>
                        (!kind || kind === projectKind) && (
                            <li key={project.title}>
                                <ProjectCard index={i + 1} {...project} />
                            </li>
                        )
                )}
            </ul>
        </>
    )
}
