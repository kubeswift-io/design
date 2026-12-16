import html from '../../components/GuestTable/preview.html?raw';
import readme from '../../components/GuestTable/README.md?raw';
import { about, preview } from '../lib/preview.js';

export default {
  title: 'Console/GuestTable',
  parameters: about(readme),
};

/** The example in the component's preview.html. */
export const Overview = { render: preview(html) };
