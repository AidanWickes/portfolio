'use client'

import { useActionState } from 'react'

import { Button } from '@/components/atoms/Button'
import { Icon } from '@/components/atoms/Icon'

type Fields = Partial<Record<'name' | 'email' | 'message', string>>

export type ContactState = {
    status: 'idle' | 'sent' | 'error'
    /** Shown under the button */
    message?: string
    /** One message per invalid field */
    errors?: Fields
    /** What was typed: React clears the form after every submit */
    values?: Fields
}

type FieldProps = {
    as?: 'input' | 'textarea'
    name: keyof Fields
    label: string
    placeholder: string
    state: ContactState
    type?: string
    autoComplete?: string
    className?: string
}

const Field = ({
    as: Control = 'input',
    name,
    label,
    state,
    className = 'h-[52px]',
    ...props
}: FieldProps) => {
    const error = state.errors?.[name]

    return (
        <div className="flex flex-col gap-2">
            <label
                htmlFor={name}
                className="font-mono text-mono-s text-ink-500 uppercase"
            >
                {label}
            </label>
            <Control
                id={name}
                name={name}
                required
                defaultValue={state.values?.[name]}
                aria-invalid={!!error}
                aria-describedby={error ? `${name}-error` : undefined}
                className={`w-full rounded-2xl border border-cream-50/18 bg-ink-950/60 px-[15px] py-[13px] text-body-m focus-ring placeholder:text-ink-500 aria-invalid:border-ember ${className}`}
                {...props}
            />
            {error && (
                <p
                    id={`${name}-error`}
                    className="text-body-m text-ember motion-safe:transition-[opacity,translate] motion-safe:duration-350 motion-safe:ease-out-expo starting:-translate-y-1 starting:opacity-0"
                >
                    {error}
                </p>
            )}
        </div>
    )
}

type ContactFormProps = {
    /** Server action that validates and sends the message */
    action: (state: ContactState, data: FormData) => Promise<ContactState>
}

export const ContactForm = ({ action }: ContactFormProps) => {
    const [state, formAction, pending] = useActionState(action, {
        status: 'idle',
    })
    const sent = state.status === 'sent' && !pending
    const swap =
        'col-start-1 row-start-1 motion-safe:transition-[opacity,scale] motion-safe:duration-300 motion-safe:ease-out-expo'

    return (
        <form
            action={formAction}
            className="flex w-full max-w-[520px] flex-col gap-5 rounded-card p-[31px] surface-glass"
        >
            <Field
                name="name"
                label="Name"
                placeholder="Your name"
                autoComplete="name"
                state={state}
            />
            <Field
                name="email"
                label="Email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
                state={state}
            />
            <Field
                as="textarea"
                name="message"
                label="Message"
                placeholder="What’s the role, team or project?"
                className="h-[140px] resize-y"
                state={state}
            />
            {/* gap-5, not Sketch's 12px: the button's glow lowers the note's contrast below AA */}
            <div className="flex flex-col items-start gap-5">
                <Button size="l" disabled={pending}>
                    {pending
                        ? 'Sending…'
                        : sent
                          ? 'Message sent'
                          : 'Send message'}
                    {/* Arrow and check share one cell and cross-fade */}
                    <span className="grid">
                        <span
                            className={`${swap} ${sent ? 'scale-50 opacity-0' : ''}`}
                        >
                            {/* Pulses on the icon, not the span, so the fade out isn't cut short */}
                            <Icon
                                name="arrow-up-right"
                                className={
                                    pending ? 'motion-safe:animate-pulse' : ''
                                }
                            />
                        </span>
                        <span
                            className={`${swap} ${sent ? '' : 'scale-50 opacity-0'}`}
                        >
                            <Icon name="check" />
                        </span>
                    </span>
                </Button>
                {/* The live region stays; only its text is swapped, so the change is announced */}
                <p
                    role="status"
                    data-status={state.status}
                    className="font-mono text-mono-s text-ink-500 uppercase data-[status=error]:text-ember data-[status=sent]:text-volt"
                >
                    <span
                        key={`${state.status}${state.message}`}
                        // The idle note is there on load: only a result rises in
                        className={`inline-block motion-safe:transition-[opacity,translate] motion-safe:duration-350 motion-safe:ease-out-expo ${state.status === 'idle' ? '' : 'starting:translate-y-1 starting:opacity-0'}`}
                    >
                        {state.message ?? 'Reply within 2 working days'}
                    </span>
                </p>
            </div>
        </form>
    )
}
