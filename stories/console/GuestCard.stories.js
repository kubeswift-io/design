import html from '../../components/GuestCard/preview.html?raw';
import readme from '../../components/GuestCard/README.md?raw';
import { about, preview } from '../lib/preview.js';

export default {
  title: 'Console/GuestCard',
  parameters: about(readme),
};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html) };
