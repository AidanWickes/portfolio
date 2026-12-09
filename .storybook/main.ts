import type { StorybookConfig } from '@storybook/nextjs-vite'

const config: StorybookConfig = {
    stories: [
        '../src/components/**/*.mdx',
        '../src/components/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    ],

    addons: [
        '@storybook/addon-docs',
        '@storybook/addon-vitest',
        '@storybook/addon-a11y',
        'storybook-addon-pseudo-states',
    ],

    framework: {
        name: '@storybook/nextjs-vite',
        options: {},
    },

    staticDirs: ['../public'],

    features: {
        docgenServer: true,
    },
}
export default config
