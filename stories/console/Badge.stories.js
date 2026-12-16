import html from '../../components/Badge/preview.html?raw';
import readme from '../../components/Badge/README.md?raw';
import { TONES, about, esc, ks, preview } from '../lib/preview.js';

export default {
  title: 'Console/Badge',
  parameters: about(readme),
  render: ({ label, tone, outline }) =>
    ks(
      `  <span class="ks-badge${tone === 'none' ? '' : ` ks-tone-${tone}`}${outline ? ' ks-badge--outline' : ''}">${esc(label)}</span>`,
    ),
  args: { label: '12 running', tone: 'ready', outline: false },
  argTypes: { tone: { control: 'select', options: ['none', ...TONES] } },
};

export const Default = {};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html), parameters: { controls: { disable: true } } };
