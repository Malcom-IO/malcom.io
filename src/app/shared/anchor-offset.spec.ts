import { anchorOffset } from './anchor-offset';

describe('anchorOffset', () => {
  let host: HTMLElement;

  const offsetFor = (hash: string, target: string): [number, number] => {
    host.innerHTML = `<nav class="malcom-navbar"></nav>${target}`;
    host.querySelector('nav')!.getBoundingClientRect = () => ({ bottom: 67 }) as DOMRect;
    history.replaceState(null, '', hash);
    return anchorOffset(document, 'section');
  };

  beforeEach(() => {
    host = document.body.appendChild(document.createElement('div'));
  });
  afterEach(() => {
    host.remove();
    history.replaceState(null, '', location.pathname);
  });

  it('clears the bar when the section has no top padding', () => {
    expect(offsetFor('#help', '<section id="help"></section>')).toEqual([0, 83]);
  });

  it('counts the padding a section already has', () => {
    expect(offsetFor('#why', '<section id="why" style="padding-top: 56px"></section>')).toEqual([0, 27]);
  });

  it('never goes negative when the padding is larger than the bar', () => {
    expect(offsetFor('#why', '<section id="why" style="padding-top: 96px"></section>')).toEqual([0, 0]);
  });

  it('ignores the padding of other targets, and a malformed hash', () => {
    expect(offsetFor('#note', '<p id="note" style="padding-top: 56px"></p>')).toEqual([0, 83]);
    expect(offsetFor('#%E0%A4%A', '')).toEqual([0, 83]);
  });
});
