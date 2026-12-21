import { Bricolage_Grotesque, Geist_Mono } from 'next/font/google'

const bricolage = Bricolage_Grotesque({
    subsets: ['latin'],
    variable: '--font-bricolage',
})

const geistMono = Geist_Mono({
    subsets: ['latin'],
    variable: '--font-geist-mono',
})

const fontVariables = `${bricolage.variable} ${geistMono.variable}`

export default fontVariables
