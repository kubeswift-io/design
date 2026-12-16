import html from '../../components/Annotation/preview.html?raw';
import readme from '../../components/Annotation/README.md?raw';
import { about, preview } from '../lib/preview.js';

export default {
  title: 'Slides/Annotation',
  parameters: about(readme),
};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html) };
