/**
 * Локальные пути из /public ('/images/x.jpg') дополняются базовым путём
 * сборки, чтобы сайт работал и в корне домена, и в подпапке (GitHub Pages).
 */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const base = import.meta.env.APP_BASE ?? '/';
  return `${base.replace(/\/$/, '')}${path}`;
}
