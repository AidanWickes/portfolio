import type { ComponentProps } from 'react'

import type { ProjectCard } from '@/components/organisms/ProjectCard'

type Project = Omit<ComponentProps<typeof ProjectCard>, 'index'> & {
    /** For the filters on /projects */
    kind: 'web' | 'mobile'
}

// Copy from CONTENT.md. Cards number themselves from their place in this list.
export const projects: Project[] = [
    {
        kind: 'mobile',
        accent: 'ultra',
        title: 'Actifind',
        description:
            'A Flutter app for finding, joining and hosting local community sports, with live maps, a team finder and badges.',
        type: 'Mobile app · Flutter',
        tags: ['Flutter', 'Firebase'],
        caption: 'Personal project',
        href: 'https://github.com/AidanWickes/actifind',
        linkLabel: 'View code',
    },
    {
        kind: 'web',
        accent: 'ember',
        title: 'PokéNext',
        description:
            'A fast, responsive Pokédex on PokéAPI with search, type filters, evolution trees and saved favourites.',
        type: 'Web app · Next.js',
        tags: ['Next.js', 'Tailwind'],
        caption: 'Personal project',
        href: 'https://github.com/AidanWickes/pokedex-next',
        linkLabel: 'View code',
    },
]
