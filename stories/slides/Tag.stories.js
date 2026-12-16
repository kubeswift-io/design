import html from '../../components/Tag/preview.html?raw';
import readme from '../../components/Tag/README.md?raw';
import { about, preview } from '../lib/preview.js';

export default {
  title: 'Slides/Tag',
  parameters: about(readme),
};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html) };
