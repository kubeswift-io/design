import remarkGfm from 'remark-gfm';

/** @type {import('@storybook/html-vite').StorybookConfig} */
export default {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.js'],
  addons: [
    {
      name: '@storybook/addon-docs',
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
  ],
  // Storybook 11 sorts the sidebar from here, not from parameters.options.storySort.
  storySorts: [
    {
      order: [
        'Introduction',
        'Getting started',
        'Foundations',
        [
          'Brand',
          'Color',
          'Typography',
          'Spacing and shape',
          'Status',
          'Logo and motifs',
          'Diagrams',
          'Naming',
          'Decisions',
        ],
        'Console',
        'Slides',
        'Pages',
      ],
    },
  ],
  framework: { name: '@storybook/html-vite', options: {} },
  // Served at /logos and /motifs, for the manager's brand image and the logo page.
  staticDirs: ['../assets'],
  core: { disableTelemetry: true },
};
