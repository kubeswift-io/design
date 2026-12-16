import tokens from '../../tokens/tokens.json' with { type: 'json' };

// Browser twin of resolveColor in scripts/lib/tokens.mjs, which reads the file system.
const byName = new Map(tokens.color.tokens.map((t) => [t.name, t]));

export function color(name, theme) {
  const { value } = byName.get(name);
  const raw = typeof value === 'string' ? value : (value[theme] ?? value.light);
  const alias = /^\{(.+)\}$/.exec(raw);
  return alias ? color(alias[1], theme) : raw;
}

export { tokens };
