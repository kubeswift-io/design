import html from '../../components/ChevronLoader/preview.html?raw';
import readme from '../../components/ChevronLoader/README.md?raw';
import { about, preview } from '../lib/preview.js';

export default {
  title: 'Slides/ChevronLoader',
  parameters: about(readme),
};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html) };
