import html from '../../components/CodePanel/preview.html?raw';
import readme from '../../components/CodePanel/README.md?raw';
import { about, preview } from '../lib/preview.js';

export default {
  title: 'Slides/CodePanel',
  parameters: about(readme),
};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html) };
