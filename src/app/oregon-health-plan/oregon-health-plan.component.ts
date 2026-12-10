import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  ViewEncapsulation,
  afterNextRender,
  effect,
  inject,
} from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { enhanceExplainer, explainerHtml } from 'oregon-uhp-explainer/explainer';
import type { EnhancedExplainer } from 'oregon-uhp-explainer/explainer';
import { QuillquestShellComponent } from '../quillquest/quillquest-shell.component';
import { ThemeService, defaultTheme } from '../shared/theme.service';

/**
 * The page's own address. Every in-page link in the explainer starts with it,
 * because index.html has `<base href="/">` and a bare "#sources" would go home.
 */
const PAGE = '/oregon-universal-health-plan';

/**
 * The explainer page is the open-source project's (npm `oregon-uhp-explainer`,
 * github.com/Malcom-IO/oregon-uhp-explainer), pinned to an exact version in
 * package.json. Its text is CC BY 4.0 and every figure in it is tested against
 * the Governance Board's documents before a release, so corrections reach this
 * page with a version bump, not a hand edit. Do not edit its wording here: open
 * an issue on the project.
 *
 * The HTML is built into the prerendered page, so it reads complete without
 * scripts. In the browser, `enhanceExplainer` adds both calculators, the picker
 * over the board's examples and print handling, and follows the site's theme.
 *
 * malcom.io's own words (the opinion link, the contact form) sit after the
 * package's element, under their own heading, and never inside it: the project
 * is neutral and does not link to the opinion pages.
 *
 * The stylesheets are the package's, scoped under `.uhp-page` and
 * `.oregon-uhp`, hence no view encapsulation; the .scss maps the site's color
 * tokens onto the package's.
 */
@Component({
  selector: 'app-oregon-health-plan',
  imports: [RouterLink, QuillquestShellComponent],
  templateUrl: './oregon-health-plan.component.html',
  styleUrls: [
    '../../../node_modules/oregon-uhp-explainer/explainer.css',
    '../../../node_modules/oregon-uhp-explainer/oregon-uhp.css',
    './oregon-health-plan.component.scss',
  ],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OregonHealthPlanComponent {
  readonly crumbs = [
    { label: 'Health care ideas', link: '/health-care' },
    { label: "Oregon's Universal Health Plan" },
  ];

  private readonly theme = inject(ThemeService).theme;

  /**
   * The whole explainer as one `<div class="uhp-page">`. Bypassing the
   * sanitizer is required: it would strip the inline styles that draw the
   * charts, the inline SVG, and the ids and data attributes the scripts use.
   * The string comes from our own pinned package, holds no script, and has no
   * user input in it. It starts in the Oregon pages' default theme, which the
   * prerendered page carries; in the browser, enhanceExplainer applies the
   * reader's own choice.
   */
  readonly explainer = inject(DomSanitizer).bypassSecurityTrustHtml(
    explainerHtml({ bar: false, skipLink: false, anchorBase: PAGE, theme: defaultTheme(PAGE) }),
  );

  constructor() {
    const host: HTMLElement = inject(ElementRef).nativeElement;
    let page: EnhancedExplainer | null = null;
    let jump = 0;
    const scroller = inject(ViewportScroller);
    // True only when the visitor opened this page directly (the router has not
    // finished a navigation yet); back and forward keep the router's own restore.
    const openedHere = !inject(Router).navigated;
    inject(DestroyRef).onDestroy(() => {
      page?.destroy();
      if (jump) cancelAnimationFrame(jump); // never set during prerender
      scroller.setOffset([0, 0]);
    });

    // The router's anchor scrolling ignores CSS scroll-margin, and the
    // explainer's sections have less top padding than the site's, so without
    // an offset a heading lands under the fixed navbar (two rows on phones).
    // Set for this page only; the site default is put back on leaving.
    // A section link (#calculator) would otherwise land the section's own top
    // padding below the navbar too, so its heading sits ~90px down; the offset
    // drops that padding so the heading, not the section box, lands under the bar.
    scroller.setOffset(() => {
      const doc = host.ownerDocument;
      const nav = doc.querySelector('.malcom-navbar');
      const below = nav ? Math.ceil(nav.getBoundingClientRect().bottom) + 16 : 0;
      const id = hashId(doc);
      const target = id ? doc.getElementById(id) : null;
      const pad = target?.matches('.xp-section')
        ? parseFloat(doc.defaultView?.getComputedStyle(target).paddingTop ?? '') || 0
        : 0;
      return [0, Math.max(0, below - pad)];
    });

    // The site's light and dark switch drives the page and both calculators.
    effect(() => {
      const theme = this.theme();
      page?.setTheme(theme);
    });

    // Browser only: afterNextRender never runs during prerendering.
    afterNextRender(() => {
      const root = host.querySelector<HTMLElement>('.uhp-page');
      if (!root) return;
      page = enhanceExplainer(root, { theme: this.theme() });
      // On a direct load the browser jumps to the hash before the calculator
      // is built, and building it changes its height, which moves every later
      // section. Jump again once the calculator has been built.
      const id = openedHere ? hashId(host.ownerDocument) : '';
      if (id && host.ownerDocument.getElementById(id)) {
        jump = requestAnimationFrame(() => scroller.scrollToAnchor(id));
      }
    });
  }
}

/** The id named by the address's hash; a malformed escape gives none. */
function hashId(doc: Document): string {
  try {
    return decodeURIComponent(doc.location.hash.slice(1));
  } catch {
    return '';
  }
}
