// Stories take their first example from the component's own preview.html and their
// description from its README.md, so each is written once.

/** The body of a preview.html, with any <style> it carries. */
export function preview(html) {
  const styles = (html.match(/<style>[\s\S]*?<\/style>/g) ?? []).filter((s) => !s.startsWith('<style>html,body{'));
  const body = /<body[^>]*>([\s\S]*)<\/body>/.exec(html)[1].trim();
  return () => styles.join('\n') + body;
}

/** A README without its title, for a docs page that already has one. */
export const about = (md) => ({
  docs: {
    description: {
      component: md
        .replace(/^# .*\n+/, '')
        .replace(/\]\((?:\.\.\/)+docs\/(\w+)\.md\)/g, '](./?path=/docs/foundations-$1--docs)'),
    },
  },
});

/** The console layer's scope, with room around the example. */
export const ks = (html, style = '') => `<div class="ks" style="padding:16px;${style}">\n${html}\n</div>`;

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export const TONES = ['ready', 'progress', 'warning', 'error', 'idle', 'unknown'];
