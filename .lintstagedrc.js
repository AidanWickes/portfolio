module.exports = {
    // Function form: type check the whole project once (passing file names to tsc ignores tsconfig.json)
    '*.{ts,tsx}': () => 'tsc --noEmit',
    // One list runs in order, so eslint and prettier never write to the same file at the same time
    '*.{js,mjs,jsx,ts,tsx}': ['eslint --fix', 'prettier --write'],
    '*.{json,md,mdx,css}': 'prettier --write',
}
