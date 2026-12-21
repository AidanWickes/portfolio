import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier'

const config = [
    ...nextVitals,
    ...nextTs,
    prettier,
    {
        rules: { curly: ['error', 'multi'] },
    },
    {
        // CommonJS tooling files (plop, lint-staged)
        files: ['**/*.js'],
        rules: { '@typescript-eslint/no-require-imports': 'off' },
    },
    { ignores: ['.next/', 'out/', 'coverage/', 'storybook-static/'] },
]

export default config
