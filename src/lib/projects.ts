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
    },
    {
        kind: 'web',
        accent: 'ultra',
        title: 'Guitar.io',
        description:
            'Practice tools for guitarists: scale charts, a note finder, a metronome and the circle of fifths.',
        type: 'Web app · JavaScript',
        tags: ['JavaScript', 'CSS'],
        caption: 'Personal project',
        href: 'https://github.com/AidanWickes/Guitar.io',
    },
    {
        kind: 'mobile',
        accent: 'ember',
        title: 'HanuFit',
        description:
            'A fitness app that builds a plan around your goal, with a run/walk timer that speaks cues with the phone locked.',
        type: 'iOS app · SwiftUI',
        tags: ['SwiftUI', 'Apple Health'],
        caption: 'Personal project',
    },
    {
        kind: 'mobile',
        accent: 'ultra',
        title: 'Kart Lap Tracker',
        description:
            'Log karting sessions and lap times, then chart your pace and best laps. Everything stays on the phone.',
        type: 'Mobile app · Expo',
        tags: ['React Native', 'TypeScript'],
        caption: 'Personal project',
    },
]
