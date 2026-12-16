import html from '../../components/Tabs/preview.html?raw';
import readme from '../../components/Tabs/README.md?raw';
import { about, esc, ks, preview } from '../lib/preview.js';

export default {
  title: 'Console/Tabs',
  parameters: about(readme),
  render: ({ tabs, selected }) =>
    ks(
      `  <div class="ks-tabs" role="tablist" aria-label="Guest">
${tabs.map((t) => `    <button class="ks-tab" role="tab" type="button" aria-selected="${t === selected}">${esc(t)}</button>`).join('\n')}
  </div>`,
    ),
  args: { tabs: ['Overview', 'Events', 'Network', 'YAML'], selected: 'Overview' },
  argTypes: { selected: { control: 'select', options: ['Overview', 'Events', 'Network', 'YAML'] } },
};

export const Default = {};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html), parameters: { controls: { disable: true } } };
