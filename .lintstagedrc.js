module.exports = {
    // Type check TypeScript files
    '*/.(ts|tsx)': () => 'yarn tsc --noEmit',
    '*.{js,jsx,ts,tsx,json,md,prettierrc,css,scss}':
        'prettier --write --config .prettierrc',
    '*.{js,jsx,ts,tsx}': 'eslint --fix',
}
