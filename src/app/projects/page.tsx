import type { Metadata } from 'next'

import { ProjectGrid } from '@/components/organisms/ProjectGrid'
import { projects } from '@/lib/projects'

export const metadata: Metadata = {
    title: 'Projects',
    description:
        'Personal projects I’ve designed and built end to end: Actifind, a Flutter app for local community sports, and PokéNext, a fast Pokédex in Next.js.',
}

export default function Projects() {
    return (
        <div className="pt-14 pb-20 lg:pt-30 lg:pb-30">
            <h1 className="text-shimmer w-fit text-display-m text-balance lg:text-display-l xl:text-display-xl">
                Things I’ve built.
            </h1>
            <p className="mt-5 max-w-[540px] pb-8 text-lead text-cream-300 lg:mt-6 lg:pb-16 lg:text-body-l">
                Personal projects I’ve designed and built end to end, from a
                community sports app to a Pokédex. Client work lives on the
                About page.
            </p>
            {/* ProjectCard titles are h3 */}
            <h2 className="sr-only">Projects</h2>
            <ProjectGrid projects={projects} />
        </div>
    )
}
