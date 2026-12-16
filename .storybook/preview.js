import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { addons } from 'storybook/preview-api';
import { GLOBALS_UPDATED } from 'storybook/internal/core-events';
import { docsTheme } from './theme.js';
import '../tokens/tokens.css';
import '../components/bundle.css';
import './preview.css';

// Pages with no story on them run no decorator, so the toolbar sets the theme for them here.
addons.getChannel().on(GLOBALS_UPDATED, ({ globals }) => {
  if (globals.theme) document.documentElement.setAttribute('data-theme', globals.theme);
});

/** @type {import('@storybook/html-vite').Preview} */
export default {
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    backgrounds: { disable: true },
    docs: { theme: docsTheme, toc: { headingSelector: 'h2, h3' } },
    a11y: { test: 'error' },
  },
  decorators: [
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
  ],
};
