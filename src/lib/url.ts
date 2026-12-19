// Prefix a site path with the configured base, so links work both on a
// custom domain (base "/") and at https://<user>.github.io/<repo>/.
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
