import html from '../../components/Lockup/preview.html?raw';
import readme from '../../components/Lockup/README.md?raw';
import { about, preview } from '../lib/preview.js';

export default {
  title: 'Slides/Lockup',
  parameters: about(readme),
};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html) };
