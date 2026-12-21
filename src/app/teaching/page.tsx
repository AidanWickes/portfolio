import type { Metadata } from 'next'

import { ContactCta } from '@/components/organisms/ContactCta'
import { FactsCard } from '@/components/organisms/FactsCard'
import { RowList } from '@/components/organisms/RowList'
import { yearsInWords } from '@/lib/years'

// Rebuilt daily, so the years in industry tick over each January
export const revalidate = 86400

export const generateMetadata = (): Metadata => ({
    title: 'Teaching',
    description: `I teach computing at South Devon College, on Level 2, T Level and FdSc Computing courses, bringing ${yearsInWords()} years of industry practice into the classroom.`,
})

const facts = [
    { label: 'Learners', value: '16–25 year olds' },
    { label: 'Qualifications', value: 'Level 2 & T Level' },
    { label: 'Higher education', value: 'FdSc Computing' },
]

const courses = [
    {
        level: 'Level 2',
        title: 'Digital Technologies: AI, Cyber, Software and Data',
        detail: 'A broad first look at AI, cyber security, software and data, building confidence before learners specialise.',
    },
    {
        level: 'T Level',
        title: 'Digital Software Development',
        detail: 'A two-year technical qualification covering programming, databases and agile teamwork, with an industry placement.',
    },
    {
        level: 'Level 5',
        title: 'FdSc Computing',
        detail: 'Degree-level computing: software, web and research skills, with projects shaped by industry.',
    },
]

const principles = [
    {
        key: '01',
        title: 'Real briefs over worksheets',
        detail: 'Local clients and live problems',
    },
    {
        key: '02',
        title: 'Ship early, demo often',
        detail: 'Sprints, stand-ups and show-and-tell',
    },
    {
        key: '03',
        title: 'Feedback that moves you on',
        detail: 'Clear, kind next steps on every piece',
    },
    {
        key: '04',
        title: 'Industry in the room',
        detail: 'Guest talks, placements and dev nights',
    },
]

export default function TeachingPage() {
    return (
        <div className="pb-12 lg:pb-16">
            <div className="flex gap-5 pt-14 pb-12 max-lg:flex-col lg:items-end lg:justify-between lg:gap-12 lg:py-30">
                <div className="flex min-w-0 flex-col gap-5 lg:gap-6">
                    <h1 className="text-shimmer w-fit text-display-m text-balance lg:text-display-l xl:text-display-xl">
                        Learn by
                        <br />
                        shipping.
                    </h1>
                    <p className="max-w-[540px] text-lead text-cream-300 lg:text-body-l">
                        My current role: computing lecturer and assessor at
                        South Devon College. I bring {yearsInWords()} years of
                        industry practice into the classroom, so learners work
                        the way real teams do.
                    </p>
                </div>
                <FactsCard
                    facts={facts}
                    className="md:max-lg:self-start lg:shrink-0"
                />
            </div>
            <section className="pb-14 lg:pt-10 lg:pb-30">
                <div className="flex items-end justify-between gap-6 pb-4 lg:pb-10">
                    <h2 className="text-display-s lg:text-display-l">
                        What I teach
                    </h2>
                    <p className="font-mono text-mono-s text-ink-500 uppercase max-lg:hidden">
                        03 Programmes · 2026–27
                    </p>
                </div>
                <ul className="grid gap-4 lg:grid-cols-3 lg:gap-8">
                    {courses.map((course) => (
                        <li
                            key={course.title}
                            className="flex flex-col gap-4 rounded-card p-6 surface-glass lg:p-8"
                        >
                            <p className="font-mono text-mono-s text-volt uppercase">
                                {course.level}
                            </p>
                            <h3 className="text-heading-s xl:text-heading-m">
                                {course.title}
                            </h3>
                            <p className="text-body-m text-cream-300">
                                {course.detail}
                            </p>
                        </li>
                    ))}
                </ul>
            </section>
            <RowList
                title="How I teach"
                meta="04 Principles"
                rows={principles}
                // Header and each row reveal on their own as they scroll in
                className="pb-14 lg:pt-10 lg:pb-30 [&_li]:reveal [&>div]:reveal"
            />
            <ContactCta />
        </div>
    )
}
