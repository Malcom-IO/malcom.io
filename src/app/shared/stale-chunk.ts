/**
 * After a deploy, a page that was already open still asks for the old route
 * files, which no longer exist. The router's lazy import then fails and the
 * click appears to do nothing. These helpers spot that failure so the app can
 * load the target as a full page instead, which picks up the new files.
 */

/** Messages browsers use when a dynamically imported file cannot be loaded. */
const CHUNK_FAILURE = [
  /Failed to fetch dynamically imported module/i, // Chrome, Edge
  /error loading dynamically imported module/i, // Firefox
  /Importing a module script failed/i, // Safari
  /ChunkLoadError/i,
  /Loading chunk [\w-]+ failed/i,
  /is not a valid JavaScript MIME type/i, // a server answered with an HTML page
];

export function isChunkLoadFailure(error: unknown): boolean {
  const message =
    error instanceof Error
      ? `${error.name}: ${error.message}`
      : typeof error === 'string'
        ? error
        : '';
  return CHUNK_FAILURE.some((pattern) => pattern.test(message));
}

/** Paths compare equal with or without a trailing slash: the host adds one. */
function samePage(a: string, b: string): boolean {
  const trim = (value: string) => value.replace(/[#?].*$/, '').replace(/\/+$/, '') || '/';
  return trim(a) === trim(b);
}

/** How long after one recovery a second one for the same address is refused. */
const RETRY_GAP_MS = 10_000;
const STORAGE_PREFIX = 'stale-chunk:';

/**
 * Loads `url` as a full page when `error` is a missing route file. Returns
 * whether it did. Two guards stop a file that is truly missing from causing a
 * reload loop: it never reloads the page the browser is already on, and it
 * will not recover the same address twice within a few seconds.
 */
export function recoverFromStaleChunk(
  error: unknown,
  url: string,
  location: Pick<Location, 'pathname' | 'assign'>,
  storage: Pick<Storage, 'getItem' | 'setItem'> | null,
  now: number = Date.now(),
): boolean {
  if (!isChunkLoadFailure(error) || samePage(url, location.pathname)) {
    return false;
  }
  const key = STORAGE_PREFIX + url.replace(/[#?].*$/, '').replace(/\/+$/, '');
  try {
    const last = Number(storage?.getItem(key) ?? 0);
    if (now - last < RETRY_GAP_MS) {
      return false;
    }
    storage?.setItem(key, String(now));
  } catch {
    // Storage can be blocked. The same-page guard above still applies.
  }
  location.assign(url);
  return true;
}
