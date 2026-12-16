import html from '../../components/Button/preview.html?raw';
import readme from '../../components/Button/README.md?raw';
import { about, esc, ks, preview } from '../lib/preview.js';

export default {
  title: 'Console/Button',
  parameters: about(readme),
  render: ({ label, variant, size, disabled }) =>
    ks(
      `  <button class="ks-btn ks-btn--${variant}${size === 'base' ? '' : ` ks-btn--${size}`}" type="button"${disabled ? ' disabled' : ''}>${esc(label)}</button>`,
    ),
  args: { label: 'Create guest', variant: 'primary', size: 'base', disabled: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'base', 'lg'] },
  },
};

export const Default = {};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html), parameters: { controls: { disable: true } } };

/** A row of actions has one primary button. */
export const InARow = {
  name: 'In a row',
  parameters: { controls: { disable: true } },
  render: () =>
    ks(
      `  <button class="ks-btn ks-btn--primary" type="button">Open console</button>
  <button class="ks-btn ks-btn--secondary" type="button">Migrate</button>
  <button class="ks-btn ks-btn--secondary" type="button">Stop</button>`,
      'display:flex;flex-wrap:wrap;gap:8px',
    ),
};
