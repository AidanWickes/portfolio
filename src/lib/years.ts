const words = [
    'zero',
    'one',
    'two',
    'three',
    'four',
    'five',
    'six',
    'seven',
    'eight',
    'nine',
    'ten',
]

/** Years in industry, counted from starting at Proctors in 2021 */
export const yearsInIndustry = () => new Date().getFullYear() - 2021

/** The same count as a word for prose, e.g. "five" */
export const yearsInWords = () =>
    words[yearsInIndustry()] ?? String(yearsInIndustry())
