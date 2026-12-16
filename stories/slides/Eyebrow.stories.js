import html from '../../components/Eyebrow/preview.html?raw';
import readme from '../../components/Eyebrow/README.md?raw';
import { about, preview } from '../lib/preview.js';

export default {
  title: 'Slides/Eyebrow',
  parameters: about(readme),
};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html) };
