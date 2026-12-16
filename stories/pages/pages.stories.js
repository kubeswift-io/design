import './pages.css';
import shell from './shell.html?raw';
import overview from './overview.html?raw';
import fleet from './fleet.html?raw';
import migrations from './migrations.html?raw';
import newVm from './new-vm.html?raw';
import explorer from './explorer.html?raw';

export default {
  title: 'Pages/Console',
  parameters: {
    controls: { disable: true },
    docs: {
      story: { inline: false, height: '900px' },
      description: {
        component:
          'The planned console screens, built from the console components. They are a plan, not the current console, and all data is sample data. Open a page and use the side menu to move between them.',
      },
    },
  },
};

const page = (content, section, scope = 'All clusters') => ({
  render: () =>
    shell
      .replace('{{scope}}', scope)
      .replace(`data-page="${section}"`, 'aria-current="page"')
      .replace('{{content}}', () => content),
});

export const Overview = page(overview, 'Overview');
export const Fleet = page(fleet, 'Fleet');
export const Migrations = page(migrations, 'Migrations');
export const NewVm = { name: 'New VM', ...page(newVm, 'Fleet') };
export const Explorer = page(explorer, 'Explorer', 'lab');
