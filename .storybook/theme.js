import { create } from 'storybook/theming';
import tokens from '../tokens/tokens.json' with { type: 'json' };
import { color } from '../stories/lib/tokens.js';

// The Storybook chrome in the system's own light colours.
const c = (name) => color(name, 'light');
const shared = {
  base: 'light',
  brandTitle: 'KubeSwift design system',
  brandUrl: 'https://github.com/kubeswift-io/design',
  brandImage: './logos/kubeswift-horizontal-light.svg',
  fontBase: tokens.type.families.sans,
  fontCode: tokens.type.families.mono,
  colorPrimary: c('accent'),
  colorSecondary: c('accent'),
  appBorderRadius: 6,
  inputBorderRadius: 6,
  textColor: c('ink'),
  textMutedColor: c('muted'),
  appBorderColor: c('line'),
};

export const managerTheme = create({
  ...shared,
  appBg: c('side'),
  appContentBg: c('surface'),
  appPreviewBg: c('bg'),
  barBg: c('surface'),
  barTextColor: c('muted'),
  barHoverColor: c('link'),
  barSelectedColor: c('accent'),
  inputBg: c('surface'),
  inputBorder: c('line-strong'),
  inputTextColor: c('ink'),
});

export const docsTheme = create(shared);
