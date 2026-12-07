import type { StorybookConfig } from '@storybook/nextjs-vite'

const config: StorybookConfig = {
    stories: [
        '../src/components/**/*.mdx',
        '../src/components/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    ],

    addons: [
        '@storybook/addon-onboarding',
        '@storybook/addon-links',
        '@chromatic-com/storybook',
        '@storybook/addon-themes',
        '@storybook/addon-docs',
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
