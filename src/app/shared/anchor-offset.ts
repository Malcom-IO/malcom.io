/**
 * How far below the top of the window a section link should land. The router's
 * anchor scrolling ignores CSS scroll-margin, so without this a heading can land
 * under the fixed navbar. A section's own top padding already clears part or all
 * of the bar, so it counts toward the gap instead of adding to it.
 *
 * `padded` picks the targets whose padding counts.
 */
export function anchorOffset(doc: Document, padded: string): [number, number] {
  const nav = doc.querySelector('.malcom-navbar');
  const below = nav ? Math.ceil(nav.getBoundingClientRect().bottom) + 16 : 0;
  const id = hashId(doc);
  const target = id ? doc.getElementById(id) : null;
  const pad = target?.matches(padded)
    ? parseFloat(doc.defaultView?.getComputedStyle(target).paddingTop ?? '') || 0
    : 0;
  return [0, Math.max(0, below - pad)];
}

/** The id in the address, or '' when there is none or it is malformed. */
export function hashId(doc: Document): string {
  try {
    return decodeURIComponent(doc.location?.hash.slice(1) ?? '');
  } catch {
    return '';
  }
}
