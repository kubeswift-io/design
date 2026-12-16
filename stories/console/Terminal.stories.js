import html from '../../components/Terminal/preview.html?raw';
import readme from '../../components/Terminal/README.md?raw';
import { about, preview } from '../lib/preview.js';

export default {
  title: 'Console/Terminal',
  parameters: about(readme),
};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html) };
