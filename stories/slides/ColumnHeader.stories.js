import html from '../../components/ColumnHeader/preview.html?raw';
import readme from '../../components/ColumnHeader/README.md?raw';
import { about, preview } from '../lib/preview.js';

export default {
  title: 'Slides/ColumnHeader',
  parameters: about(readme),
};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html) };
