import html from '../../components/DiagramNode/preview.html?raw';
import readme from '../../components/DiagramNode/README.md?raw';
import { about, preview } from '../lib/preview.js';

export default {
  title: 'Slides/DiagramNode',
  parameters: about(readme),
};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html) };
