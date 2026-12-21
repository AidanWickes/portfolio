import type { Metadata } from 'next'

import { Glow } from '@/components/atoms/Glow'
import { ProjectGrid } from '@/components/organisms/ProjectGrid'
import { projects } from '@/lib/projects'

export const metadata: Metadata = { title: 'Projects' }

export default function Projects() {
    return (
        <div className="relative pt-14 pb-20 lg:pt-30 lg:pb-30">
            <Glow />
            <h1 className="-mb-[0.2em] w-fit bg-[linear-gradient(to_right_in_oklch,var(--color-bloom),var(--color-ember),var(--color-volt))] bg-clip-text pb-[0.2em] text-[60px]/[60px] font-bold tracking-[-2px] text-balance text-transparent lg:text-display-xl">
                Things I’ve built.
            </h1>
            <p className="mt-5 max-w-[540px] pb-8 text-[17px]/[26px] text-cream-300 lg:mt-6 lg:pb-16 lg:text-body-l">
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
