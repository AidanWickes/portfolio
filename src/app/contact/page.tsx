import type { Metadata } from 'next'

import { Glow } from '@/components/atoms/Glow'
import { Status } from '@/components/molecules/Status'
import { ContactForm } from '@/components/organisms/ContactForm'
import { sendMessage } from './actions'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
    return (
        <div className="relative flex flex-col gap-5 py-18 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:py-30">
            <Glow className="lg:-top-18" />
            <div className="flex flex-col items-start gap-5 lg:gap-6">
                <h1 className="-mb-[0.2em] w-fit bg-[linear-gradient(to_right_in_oklch,var(--color-bloom),var(--color-ember),var(--color-volt))] bg-clip-text pb-[0.2em] text-display-l text-transparent max-xl:tracking-[-3px] xl:text-display-xl">
                    Say hello.
                </h1>
                <p className="max-w-[540px] text-[17px]/[26px] text-cream-300 lg:text-body-l">
                    Hiring for a design or frontend role? Send me a message and
                    I’ll get back to you within two working days.
                </p>
                <Status>Open to full-time roles</Status>
            </div>
            {/* Darkens the glass so the form's labels pass AA over the glow */}
            <div className="w-full max-w-[520px] rounded-card bg-ink-950/75">
                <ContactForm action={sendMessage} />
            </div>
        </div>
    )
}
