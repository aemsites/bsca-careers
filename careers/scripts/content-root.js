/**
 * The folder the site's content lives in, e.g. `/careers` when the careers site is served under
 * `www.blueshieldca.com/careers`. Every shared content file (nav, footer, fragments, sheets,
 * the story index) is read from under it.
 *
 * Set per site in the bulk metadata sheet (`content-root` column on the `/**` row). Empty, `/` or
 * missing means the site root, as before the move. The 404 page has no page metadata: it uses
 * `/careers` when the missing address is under `/careers/`.
 *
 * No imports, so the small modules that load early (placeholders, configs) can use it too.
 */

/** Folder used on the 404 page for addresses under it (no metadata there). */
const DEFAULT_FOLDER = '/careers';

/**
 * @returns {string} '' (site root) or a folder path without a trailing slash, e.g. '/careers'
 */
export function contentRoot() {
  const meta = document.head?.querySelector('meta[name="content-root"]');
  const value = (meta?.content || '').trim();
  if (value) {
    const folder = value.replace(/^\/+|\/+$/g, '');
    return folder ? `/${folder}` : '';
  }
  if (window.isErrorPage && window.location.pathname.startsWith(`${DEFAULT_FOLDER}/`)) return DEFAULT_FOLDER;
  return '';
}

/**
 * A site-root path under the content root: contentPath('/nav') is '/careers/nav' after the move.
 * @param {string} path a path starting with '/'
 * @returns {string}
 */
export function contentPath(path) {
  return `${contentRoot()}${path}`;
}

/**
 * Whether a same-origin path belongs to this site (the content root and everything under it).
 * With the site root as the content root, every path does.
 * @param {string} pathname
 * @returns {boolean}
 */
export function isInContentRoot(pathname) {
  const root = contentRoot();
  return !root || pathname === root || pathname.startsWith(`${root}/`);
}
