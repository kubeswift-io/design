import { Markdown } from '@storybook/addon-docs/blocks';
import contrast from '../../tokens/contrast.json' with { type: 'json' };
import { color, tokens } from './tokens.js';

const REPO = 'https://github.com/kubeswift-io/design/blob/main/';
const PAGES = { brand: 'brand', diagrams: 'diagrams', naming: 'naming', status: 'status' };

/** A file from docs/, with links to the other docs kept inside Storybook and the rest sent to the repository. */
export function Doc({ source, from = 'docs' }) {
  const text = source.replace(/\]\((?!https?:|#)([^)]+)\)/g, (_, href) => {
    const page = /^(?:\.\.\/)?(\w+)\.md$/.exec(href);
    if (page && PAGES[page[1]]) return `](./?path=/docs/foundations-${PAGES[page[1]]}--docs)`;
    return `](${new URL(href, `${REPO}${from}/`).href})`;
  });
  return <Markdown>{text}</Markdown>;
}

const named = (test) => tokens.color.tokens.filter((t) => test(t.name));
const isRamp = (n) => n.startsWith('slate-');
const isBrand = (n) => ['white', 'azure', 'azure-light', 'azure-deep', 'citron', 'mark-black'].includes(n);
const isBadge = (n) => n.startsWith('status-');
const SETS = {
  brand: isBrand,
  ramp: isRamp,
  badge: isBadge,
  role: (n) => !isBrand(n) && !isRamp(n) && !isBadge(n),
};

/** Live swatches: the chip follows the toolbar theme, and both values are written out. */
export function Colors({ set }) {
  return (
    <div className="ks sb-sample sb-unstyled">
      <div className="sb-swatches">
        {named(SETS[set]).map((t) => {
          const [light, dark] = ['light', 'dark'].map((th) => color(t.name, th));
          return (
            <div className="sb-swatch" key={t.name}>
              <span className="sb-swatch__chip" style={{ background: `var(--${t.name})` }} />
              <strong className="ks-mono">{t.name}</strong>
              <span className="sb-swatch__value">{light === dark ? light : `${light} light, ${dark} dark`}</span>
              <span className="sb-swatch__usage">{t.usage}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (Math.floor(((hi + 0.05) / (lo + 0.05)) * 10) / 10).toFixed(1);
};

/** Every pair in tokens/contrast.json, measured from the token values. */
export function Contrast() {
  return (
    <div className="ks sb-sample sb-unstyled">
      <div className="ks-table-wrap">
        <table className="ks-table">
          <thead>
            <tr>
              <th>Colour</th>
              <th>On</th>
              <th>Light</th>
              <th>Dark</th>
              <th>Floor</th>
            </tr>
          </thead>
          <tbody>
            {contrast.map(([fg, bg, floor]) => (
              <tr key={`${fg}/${bg}`}>
                <td className="ks-mono">{fg}</td>
                <td className="ks-mono">{bg}</td>
                {['light', 'dark'].map((th) => (
                  <td key={th}>{ratio(color(fg, th), color(bg, th))}</td>
                ))}
                <td>{floor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Type({ group }) {
  const g = tokens.type.groups.find((x) => x.name === group);
  return (
    <div className="ks sb-sample sb-unstyled">
      {g.styles.map((s) => (
        <div className="sb-type" key={s.name}>
          <span className="ks-mono">
            .{s.name} {s.fontSize} / {s.lineHeight}, {s.fontWeight}
          </span>
          <span className={`${s.name} sb-type__sample`}>{s.sample}</span>
          <span className="sb-swatch__usage">{s.usage}</span>
        </div>
      ))}
    </div>
  );
}

/** Spacing, radius or stroke tokens, each drawn at its size. */
export function Scale({ set }) {
  const draw = {
    spacing: (t) => <div className="sb-bar" style={{ width: t.value }} />,
    radius: (t) => (
      <div style={{ width: 72, height: 40, border: '1px solid var(--line-strong)', borderRadius: t.value }} />
    ),
    stroke: (t) => <div style={{ width: 120, borderTop: `${t.value} solid var(--ink)` }} />,
  }[set];
  return (
    <div className="ks sb-sample sb-unstyled">
      <div className="ks-table-wrap">
        <table className="ks-table">
          <thead>
            <tr>
              <th>Token</th>
              <th>Value</th>
              <th>Size</th>
              <th>Use</th>
            </tr>
          </thead>
          <tbody>
            {tokens[set].tokens.map((t) => (
              <tr key={t.name}>
                <td className="ks-mono">{t.name}</td>
                <td className="ks-mono">{t.value}</td>
                <td>{draw(t)}</td>
                <td>{t.usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Logos({ files }) {
  return (
    <div className="sb-logos sb-unstyled">
      {files.map(([file, ground]) => (
        <figure key={file} style={{ margin: 0 }}>
          <div className="sb-logo" style={{ background: color(ground, 'light') }}>
            <img src={`./${file}`} alt="" />
          </div>
          <figcaption style={{ fontSize: 13, paddingTop: 6 }}>{file.split('/')[1]}</figcaption>
        </figure>
      ))}
    </div>
  );
}
