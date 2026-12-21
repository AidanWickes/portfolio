import type { StorybookConfig } from '@storybook/nextjs-vite'

const config: StorybookConfig = {
    stories: [
        '../src/components/**/*.mdx',
        '../src/components/**/*.stories.tsx',
    ],

    addons: [
        '@storybook/addon-docs',
        '@storybook/addon-vitest',
        '@storybook/addon-a11y',
        'storybook-addon-pseudo-states',
    ],

    framework: '@storybook/nextjs-vite',

    staticDirs: ['../public'],

    features: {
        docgenServer: true,
    },
}
export default config
