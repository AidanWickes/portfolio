import { afterEach, beforeEach, expect, test, vi } from 'vitest'

import { sendMessage } from './actions'

const send = (fields: Record<string, string>) => {
    const data = new FormData()
    Object.entries(fields).forEach(([key, value]) => data.set(key, value))
    return sendMessage({ status: 'idle' }, data)
}
const good = {
    name: ' Sam Taylor ',
    email: 'sam@example.com',
    message: 'Frontend role',
}
const fetchMock = vi.fn<typeof fetch>()

beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock)
    vi.stubEnv('RESEND_API_KEY', 're_test')
    vi.stubEnv('CONTACT_TO', 'inbox@example.com')
    vi.stubEnv('CONTACT_FROM', 'site@example.com')
    vi.spyOn(console, 'error').mockImplementation(() => {})
    fetchMock.mockReset().mockResolvedValue(new Response('{}'))
})

afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
})

test('sends a valid message, with replies going to the sender', async () => {
    expect((await send(good)).status).toBe('sent')
    const body = JSON.parse(String(fetchMock.mock.calls[0][1]?.body))
    expect(body).toMatchObject({
        to: 'inbox@example.com',
        reply_to: 'sam@example.com',
        subject: 'Portfolio message from Sam Taylor',
    })
})

test('rejects bad fields without sending, and keeps what was typed', async () => {
    const state = await send({ name: ' ', email: 'nope', message: 'Hi' })
    expect(Object.keys(state.errors ?? {})).toEqual(['name', 'email'])
    expect(state.values?.message).toBe('Hi')
    expect(fetchMock).not.toHaveBeenCalled()
})

test.each([
    [
        'Resend refuses',
        () => fetchMock.mockResolvedValue(new Response('no', { status: 403 })),
    ],
    [
        'the network fails',
        () => fetchMock.mockRejectedValue(new Error('offline')),
    ],
    ['env vars are missing', () => vi.stubEnv('RESEND_API_KEY', '')],
])('never claims success when %s', async (_, breakIt) => {
    breakIt()
    const state = await send(good)
    expect(state.status).toBe('error')
    expect(state.values?.message).toBe('Frontend role')
})
