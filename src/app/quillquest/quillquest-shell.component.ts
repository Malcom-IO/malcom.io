import { Component, input } from '@angular/core';
import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LogoComponent } from '../shared/logo.component';
import { SiteHeaderComponent } from '../shared/site-header.component';

/** One step of a page's breadcrumb trail. The last step is the page itself and has no link. */
export interface Crumb {
  label: string;
  link?: string;
}

/**
 * Chrome for every page but the homepage: the site's top menu, an optional
 * breadcrumb trail, and the footer. Page content is projected into <main>.
 *
 * (Named for QuillQuest, the first page that used it; it now wraps the
 * privacy policy and all the health care pages too.)
 */
@Component({
  selector: 'app-quillquest-shell',
  imports: [DatePipe, NgTemplateOutlet, RouterLink, LogoComponent, SiteHeaderComponent],
  template: `
    <app-site-header></app-site-header>

    <ng-template #content>
      @if (crumbs().length) {
        <nav class="crumbs" aria-label="Breadcrumb">
          <div class="container">
            <ol>
              <li class="crumb-home"><a routerLink="/">Home</a></li>
              @for (c of crumbs(); track c.label; let last = $last) {
                <li [class.crumb-here]="last" [class.crumb-up]="isParent($index)">
                  @if (c.link && !last) {
                    <a [routerLink]="c.link">{{ c.label }}</a>
                  } @else {
                    <span aria-current="page">{{ c.label }}</span>
                  }
                </li>
              }
            </ol>
          </div>
        </nav>
      }
      <ng-content></ng-content>
    </ng-template>
    @if (ownMain()) {
      <main id="main-content" class="shell-main"><ng-container [ngTemplateOutlet]="content" /></main>
    } @else {
      <div id="main-content" class="shell-main"><ng-container [ngTemplateOutlet]="content" /></div>
    }

    <footer class="page-footer">
      <div
        class="container py-4 d-flex flex-wrap justify-content-between align-items-center gap-3"
      >
        <a routerLink="/" class="text-decoration-none"><app-logo></app-logo></a>
        <nav class="d-flex flex-wrap gap-4 font-monospace small page-footer-nav" aria-label="Footer">
          <a routerLink="/">Home</a>
          <a routerLink="/quillquest">QuillQuest</a>
          <a routerLink="/health-care">Health care ideas</a>
          <a [routerLink]="['/']" fragment="contact">Contact</a>
          <a routerLink="/privacy">Privacy</a>
        </nav>
        <div class="text-muted-2 font-monospace small">© {{ currentDate | date: 'yyyy' }} Malcom IO LLC</div>
      </div>
    </footer>
  `,
})
export class QuillquestShellComponent {
  /**
   * False when the projected content brings its own <main>, as the Oregon
   * explainer from npm does: a page may have only one visible <main>. The
   * wrapper keeps id="main-content" either way for the skip link.
   */
  readonly ownMain = input(true);

  /**
   * The trail from Home to this page, Home left out (it is always first).
   * Empty: no breadcrumb. On phones only the step just above the page shows,
   * as a back link.
   */
  readonly crumbs = input<Crumb[]>([]);

  isParent(i: number): boolean {
    const n = this.crumbs().length;
    return i === n - 2;
  }

  currentDate = new Date();
}
