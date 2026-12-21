// Inlines one of the motion kit's SVG files so the interior pages can drive its own CSS animations with the scroll.
// Inline SVG styles are global to the page, so every class, id and keyframe name in the file gets a prefix first;
// nothing in the file can then clash with the site's CSS or with another inlined drawing.
export function inlineSvg(raw: string, prefix: string, label?: string): string {
  let svg = raw.replace(/<\?xml[^>]*>/, '').replace(/<!--[\s\S]*?-->/g, '').trim();
  const p = (n: string) => `${prefix}-${n}`;
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const keyframes = [...svg.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]);
  const classes = new Set<string>();
  for (const m of svg.matchAll(/\sclass="([^"]+)"/g)) m[1].split(/\s+/).forEach((c) => c && classes.add(c));
  const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);

  // keyframe names, where they are declared and wherever an animation uses them
  for (const k of keyframes) {
    svg = svg.replace(new RegExp(`@keyframes\\s+${esc(k)}\\b`, 'g'), `@keyframes ${p(k)}`);
    svg = svg.replace(new RegExp(`(animation(?:-name)?\\s*:\\s*)${esc(k)}\\b`, 'g'), `$1${p(k)}`);
  }
  // class names, in the style sheet and on the elements
  svg = svg.replace(/<style>([\s\S]*?)<\/style>/g, (_, css: string) => {
    for (const c of classes) css = css.replace(new RegExp(`\\.${esc(c)}(?![\\w-])`, 'g'), `.${p(c)}`);
    for (const id of ids) css = css.replace(new RegExp(`#${esc(id)}(?![\\w-])`, 'g'), `#${p(id)}`);
    return `<style>${css}</style>`;
  });
  svg = svg.replace(/\sclass="([^"]+)"/g, (_, v: string) => ` class="${v.split(/\s+/).filter(Boolean).map(p).join(' ')}"`);
  // ids and everything that points at them
  for (const id of ids) {
    svg = svg.replace(new RegExp(`\\sid="${esc(id)}"`, 'g'), ` id="${p(id)}"`);
    svg = svg.replace(new RegExp(`url\\(#${esc(id)}\\)`, 'g'), `url(#${p(id)})`);
    svg = svg.replace(new RegExp(`href="#${esc(id)}"`, 'g'), `href="#${p(id)}"`);
  }
  // the drawing's own title is replaced by the page's alt text
  svg = svg.replace(/<title>[\s\S]*?<\/title>/, '');
  svg = svg.replace(/<svg\b([^>]*)>/, (_, attrs: string) => {
    const a = attrs.replace(/\s(role|aria-label|aria-hidden|focusable|width|height)="[^"]*"/g, '');
    return label ? `<svg${a} role="img" aria-label="${label.replace(/"/g, '&quot;')}">` : `<svg${a} aria-hidden="true" focusable="false">`;
  });
  return svg;
}
