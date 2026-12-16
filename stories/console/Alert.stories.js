import html from '../../components/Alert/preview.html?raw';
import readme from '../../components/Alert/README.md?raw';
import { TONES, about, esc, ks, preview } from '../lib/preview.js';

export default {
  title: 'Console/Alert',
  parameters: about(readme),
  render: ({ title, body, tone }) =>
    ks(
      `  <div class="ks-alert ks-tone-${tone}"${tone === 'error' ? ' role="alert"' : ''}>
    <span class="ks-alert__title">${esc(title)}</span>
    <span class="ks-alert__body">${esc(body)}</span>
  </div>`,
    ),
  args: {
    title: 'edge-ams did not answer',
    body: 'Its VMs are unknown, not absent. Counts and lists below leave them out.',
    tone: 'warning',
  },
  argTypes: { tone: { control: 'inline-radio', options: ['progress', 'warning', 'error'] } },
};

export const Default = {};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html), parameters: { controls: { disable: true } } };
