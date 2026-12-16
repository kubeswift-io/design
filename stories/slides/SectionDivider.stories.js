import html from '../../components/SectionDivider/preview.html?raw';
import readme from '../../components/SectionDivider/README.md?raw';
import { about, preview } from '../lib/preview.js';

export default {
  title: 'Slides/SectionDivider',
  parameters: about(readme),
};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html) };
