import type { Metadata } from 'next'

import { Tag } from '@/components/atoms/Tag'
import { Status } from '@/components/molecules/Status'
import { ContactCta } from '@/components/organisms/ContactCta'
import { FactsCard } from '@/components/organisms/FactsCard'
import { RowList } from '@/components/organisms/RowList'
import { yearsInWords } from '@/lib/years'

// Rebuilt daily, so the years in industry tick over each January
export const revalidate = 86400

export const generateMetadata = (): Metadata => ({
    title: 'About',
    description: `I’m a designer and frontend developer from Torquay, Devon, with ${yearsInWords()} years in industry building accessible, content-rich sites in Next.js and Drupal.`,
})

const facts = [
    { label: 'Role', value: 'Designer & developer' },
    { label: 'Based in', value: 'Torquay, Devon' },
    { label: 'Currently', value: 'Teaching computing' },
]

const path = [
    {
        key: 'Now',
        title: 'Lecturer & assessor',
        detail: 'South Devon College · Hi-Tech and Digital Centre',
    },
    {
        key: '2025–Now',
        title: 'Independent developer',
        detail: 'Actifind, HanuFit, guitar.io, PokéNext and a kart tracker',
    },
    {
        key: '2025',
        title: 'Developer',
        detail: 'Full Fat Things · Dignity Funerals rebuild in Next.js',
    },
    {
        key: '2021–24',
        title: 'Frontend Web Developer',
        detail: 'Proctors · Accessibility, page builder, ordering system',
    },
    {
        key: '2017–21',
        title: 'BSc Internet Design (2:1)',
        detail: 'University of Plymouth',
    },
]

const toolkit = [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind',
    'Drupal',
    'Twig',
    'Flutter',
    'SCSS',
    'Storybook',
    'Git',
]

export default function AboutPage() {
    return (
        <div className="pb-12 lg:pb-16">
            <div className="flex gap-5 pt-14 pb-12 max-lg:flex-col lg:items-end lg:justify-between lg:gap-12 lg:py-30">
                <div className="flex min-w-0 flex-col gap-5 lg:gap-6">
                    <h1 className="text-shimmer w-fit text-display-m text-balance lg:text-display-l xl:text-display-xl">
                        Hi, I’m Aidan.
                    </h1>
                    <p className="max-w-[540px] text-lead text-cream-300 lg:text-body-l">
                        I’m a designer and frontend developer from Devon with
                        {yearsInWords()} years in industry building accessible,
                        content-rich sites in Next.js and Drupal. Right now I’m
                        teaching computing while I look for my next full-time
                        role.
                    </p>
                </div>
                <FactsCard
                    facts={facts}
                    className="md:max-lg:self-start lg:shrink-0"
                >
                    <Status>Open to full-time roles</Status>
                </FactsCard>
            </div>
            <RowList
                title="The path so far"
                meta={`${String(path.length).padStart(2, '0')} Chapters`}
                rows={path}
                className="pb-14 lg:pt-10 lg:pb-30"
            />
            <section className="flex gap-4 pb-14 max-lg:flex-col lg:justify-between lg:gap-12 lg:pb-30">
                <div className="flex reveal flex-col gap-4">
                    <h2 className="text-display-s lg:text-display-l">
                        Toolkit
                    </h2>
                    <p className="text-body-m text-cream-300 max-lg:hidden">
                        What I reach for when I design and build.
                    </p>
                </div>
                <ul className="flex reveal flex-wrap content-start gap-2 lg:w-[640px] lg:gap-3">
                    {toolkit.map((tool) => (
                        <li key={tool}>
                            <Tag kind="outline">{tool}</Tag>
                        </li>
                    ))}
                </ul>
            </section>
            <ContactCta />
        </div>
    )
}
