import html from '../../components/Phases/preview.html?raw';
import readme from '../../components/Phases/README.md?raw';
import { about, esc, ks, preview } from '../lib/preview.js';

export default {
  title: 'Console/Phases',
  parameters: about(readme),
  render: ({ phases, current, failed, compact }) => {
    const at = phases.indexOf(current);
    const state = (i) =>
      i < at
        ? ' data-state="done"'
        : i > at
          ? ''
          : failed
            ? ' data-state="failed"'
            : ' data-state="current" aria-current="step"';
    const items = phases.map((p, i) => `    <li class="ks-phase"${state(i)}>${esc(p)}</li>`).join('\n');
    return ks(
      `  <ol class="ks-phases${compact ? ' ks-phases--compact' : ''}">\n${items}\n  </ol>`,
      compact ? 'max-width:320px' : '',
    );
  },
  args: {
    phases: ['Validating', 'Preparing', 'StopAndCopy', 'Resuming', 'Completed'],
    current: 'StopAndCopy',
    failed: false,
    compact: false,
  },
  argTypes: {
    current: { control: 'select', options: ['Validating', 'Preparing', 'StopAndCopy', 'Resuming', 'Completed'] },
  },
};

export const Default = {};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html), parameters: { controls: { disable: true } } };

const path = (phases, current, failed = false) => ({
  parameters: { controls: { include: ['current', 'failed', 'compact'] } },
  args: { phases, current, failed },
  argTypes: { current: { control: 'select', options: phases } },
});

export const SwiftMigration = {
  name: 'SwiftMigration',
  ...path(['Validating', 'Preparing', 'StopAndCopy', 'Resuming', 'Completed'], 'Preparing'),
};
export const SwiftImage = {
  name: 'SwiftImage',
  ...path(['Pending', 'Importing', 'Validating', 'Preparing', 'Snapshotting', 'Ready'], 'Importing'),
};
export const SwiftSnapshot = {
  name: 'SwiftSnapshot',
  ...path(['Pending', 'Capturing', 'Uploading', 'Ready'], 'Uploading', true),
};
export const SwiftRestore = {
  name: 'SwiftRestore',
  ...path(['Pending', 'Downloading', 'Restoring', 'Resuming', 'Ready'], 'Restoring'),
};
