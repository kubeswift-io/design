import html from '../../components/Field/preview.html?raw';
import readme from '../../components/Field/README.md?raw';
import { about, esc, ks, preview } from '../lib/preview.js';

export default {
  title: 'Console/Field',
  parameters: about(readme),
  render: ({ label, value, hint, error, mono }) =>
    ks(
      `  <div class="ks-field">
    <label class="ks-label" for="field">${esc(label)}</label>
    <input class="ks-input${mono ? ' ks-input--mono' : ''}" id="field" value="${esc(value)}" aria-describedby="field-note"${error ? ' aria-invalid="true"' : ''}>
    <span class="${error ? 'ks-field__error' : 'ks-field__hint'}" id="field-note">${esc(error || hint)}</span>
  </div>`,
      'max-width:360px',
    ),
  args: { label: 'Name', value: 'edge-gw-01', hint: 'Lowercase letters, numbers and hyphens.', error: '', mono: true },
};

export const Default = {};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html), parameters: { controls: { disable: true } } };
