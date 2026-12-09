import { isChunkLoadFailure, recoverFromStaleChunk } from './stale-chunk';

function fakeLocation(pathname: string) {
  const assigned: string[] = [];
  return {
    pathname,
    assign: (url: string) => {
      assigned.push(url);
    },
    assigned,
  };
}

function fakeStorage() {
  const items = new Map<string, string>();
  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => {
      items.set(key, value);
    },
  };
}

const missingFile = new TypeError('Failed to fetch dynamically imported module');

describe('stale chunk recovery', () => {
  it('recognizes each browser’s missing-file message', () => {
    expect(
      isChunkLoadFailure(
        new TypeError('Failed to fetch dynamically imported module: https://x/chunk-A.js'),
      ),
    ).toBe(true);
    expect(isChunkLoadFailure(new TypeError('error loading dynamically imported module'))).toBe(
      true,
    );
    expect(isChunkLoadFailure(new TypeError('Importing a module script failed.'))).toBe(true);
    expect(isChunkLoadFailure('ChunkLoadError: Loading chunk 12 failed.')).toBe(true);
  });

  it('ignores other errors', () => {
    expect(isChunkLoadFailure(new Error('Cannot match any routes'))).toBe(false);
    expect(isChunkLoadFailure(undefined)).toBe(false);
  });

  it('loads the target as a full page when a route file is missing', () => {
    const location = fakeLocation('/');
    expect(recoverFromStaleChunk(missingFile, '/health-care', location, fakeStorage(), 50_000)).toBe(
      true,
    );
    expect(location.assigned).toEqual(['/health-care']);
  });

  it('does not reload the page it is already on', () => {
    const location = fakeLocation('/health-care');
    expect(recoverFromStaleChunk(missingFile, '/health-care', location, fakeStorage(), 50_000)).toBe(
      false,
    );
    expect(location.assigned).toEqual([]);
  });

  it('treats a trailing slash added by the host as the same page', () => {
    // The host serves /health-care/ while the router reports /health-care.
    const location = fakeLocation('/health-care/');
    expect(recoverFromStaleChunk(missingFile, '/health-care', location, null, 50_000)).toBe(false);
    expect(
      recoverFromStaleChunk(missingFile, '/health-care#help', location, null, 50_000),
    ).toBe(false);
    expect(location.assigned).toEqual([]);
  });

  it('refuses a second recovery of the same address within ten seconds', () => {
    const storage = fakeStorage();
    const location = fakeLocation('/');
    expect(recoverFromStaleChunk(missingFile, '/health-care', location, storage, 50_000)).toBe(true);
    expect(recoverFromStaleChunk(missingFile, '/health-care/', location, storage, 53_000)).toBe(
      false,
    );
    expect(location.assigned).toEqual(['/health-care']);
  });

  it('recovers the same address again later, after another deploy', () => {
    const storage = fakeStorage();
    const location = fakeLocation('/');
    recoverFromStaleChunk(missingFile, '/health-care', location, storage, 50_000);
    expect(recoverFromStaleChunk(missingFile, '/health-care', location, storage, 70_000)).toBe(true);
    expect(location.assigned).toEqual(['/health-care', '/health-care']);
  });

  it('still recovers when storage is blocked', () => {
    const blocked = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
    };
    const location = fakeLocation('/');
    expect(recoverFromStaleChunk(missingFile, '/health-care', location, blocked, 50_000)).toBe(true);
    expect(location.assigned).toEqual(['/health-care']);
  });

  it('leaves unrelated navigation errors alone', () => {
    const location = fakeLocation('/');
    expect(recoverFromStaleChunk(new Error('boom'), '/health-care', location, fakeStorage())).toBe(
      false,
    );
    expect(location.assigned).toEqual([]);
  });
});
