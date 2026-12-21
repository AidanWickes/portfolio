'use server'

import { type } from 'arktype'

import type { ContactState } from '@/components/organisms/ContactForm'

const Message = type({
    name: 'string.trim |> 1 <= string <= 100',
    email: 'string.trim |> string.email',
    message: 'string.trim |> 1 <= string <= 5000',
})

const fieldErrors = {
    name: 'Enter your name, up to 100 characters',
    email: 'Enter a full email address',
    message: 'Write a message, up to 5,000 characters',
}

const text = (value: FormDataEntryValue | null) =>
    typeof value === 'string' ? value : ''

export async function sendMessage(
    _: ContactState,
    data: FormData
): Promise<ContactState> {
    const values = {
        name: text(data.get('name')),
        email: text(data.get('email')),
        message: text(data.get('message')),
    }
    const valid = Message(values)

    if (valid instanceof type.errors) {
        const errors: ContactState['errors'] = {}
        valid.issues.forEach(({ path }) => {
            const field = path[0] as keyof typeof fieldErrors
            errors[field] = fieldErrors[field]
        })
        return {
            status: 'error',
            message: 'Check the fields above',
            errors,
            values,
        }
    }

    try {
        const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env
        if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM)
            throw new Error('Missing env vars, see .env.example')

        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${RESEND_API_KEY}`,
                'Content-Type': 'application/json',
                'User-Agent': 'portfolio/1.0',
            },
            body: JSON.stringify({
                from: CONTACT_FROM,
                to: CONTACT_TO,
                reply_to: valid.email,
                subject: `Portfolio message from ${valid.name.replace(/\s+/g, ' ')}`,
                text: `${valid.message}\n\n${valid.name}\n${valid.email}`,
            }),
            signal: AbortSignal.timeout(10_000),
        })
        if (!response.ok)
            throw new Error(
                `Resend ${response.status}: ${await response.text()}`
            )
    } catch (error) {
        console.error('Contact form:', error)
        return {
            status: 'error',
            message: 'Message not sent. Please try again.',
            values,
        }
    }

    return {
        status: 'sent',
        message: 'Thanks, I’ll reply within 2 working days',
    }
}
