import html from '../../components/Status/preview.html?raw';
import readme from '../../components/Status/README.md?raw';
import { TONES, about, esc, ks, preview } from '../lib/preview.js';

export default {
  title: 'Console/Status',
  parameters: about(readme),
  render: ({ phase, tone, pulse }) =>
    ks(`  <span class="ks-status ks-tone-${tone}"${pulse ? ' data-pulse' : ''}>${esc(phase)}</span>`),
  args: { phase: 'StopAndCopy', tone: 'progress', pulse: true },
  argTypes: { tone: { control: 'select', options: TONES } },
};

export const Default = {};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html), parameters: { controls: { disable: true } } };

/** The tones and the phases that use them. The full map is in Foundations, Status. */
export const Tones = {
  parameters: { controls: { disable: true } },
  render: () =>
    ks(
      [
        ['ready', 'Running'],
        ['progress', 'Importing'],
        ['warning', 'Pending'],
        ['error', 'Failed'],
        ['idle', 'Stopped'],
        ['unknown', 'Unknown'],
      ]
        .map(([tone, phase]) => `  <span class="ks-status ks-tone-${tone}">${phase}</span>`)
        .join('\n'),
      'display:grid;gap:12px;justify-items:start',
    ),
};
