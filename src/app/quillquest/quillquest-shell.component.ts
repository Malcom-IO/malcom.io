import { Component, input } from '@angular/core';
import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LogoComponent } from '../shared/logo.component';
import { ThemeToggleComponent } from '../shared/theme-toggle.component';

/**
 * Chrome for the QuillQuest marketing page: the fixed navbar and the footer,
 * matching the studio pages'. Page content is projected into <main> via
 * <ng-content>.
 *
 * It wrapped three pages until 2026-08-17, when privacy / support / For Schools
 * moved to QuillQuest's own site (now quillquest.net); only the landing page uses
 * it now, but it stays a component so the chrome isn't duplicated inline.
 */
@Component({
  selector: 'app-quillquest-shell',
  imports: [DatePipe, NgTemplateOutlet, RouterLink, RouterLinkActive, LogoComponent, ThemeToggleComponent],
  template: `
    <header id="header">
      <nav
        class="navbar navbar-expand-lg fixed-top malcom-navbar"
        aria-label="Primary"
      >
        <div class="container">
          <a class="navbar-brand" routerLink="/"><app-logo></app-logo></a>
          <ul class="navbar-nav ms-auto flex-row align-items-center gap-3 gap-sm-4">
            <li class="nav-item"><a class="nav-link" routerLink="/">Home</a></li>
            <li class="nav-item">
              <a
                class="nav-link"
                routerLink="/quillquest"
                routerLinkActive="active"
                ariaCurrentWhenActive="page"
                [routerLinkActiveOptions]="{ exact: false }"
                >QuillQuest</a
              >
            </li>
            <li class="nav-item">
              <a class="nav-link" [routerLink]="['/']" fragment="contact">Contact</a>
            </li>
            <li class="nav-item d-flex"><app-theme-toggle></app-theme-toggle></li>
          </ul>
        </div>
      </nav>
    </header>

    <ng-template #content><ng-content></ng-content></ng-template>
    @if (ownMain()) {
      <main id="main-content"><ng-container [ngTemplateOutlet]="content" /></main>
    } @else {
      <div id="main-content"><ng-container [ngTemplateOutlet]="content" /></div>
    }

    <footer class="page-footer">
      <div
        class="container py-4 d-flex flex-wrap justify-content-between align-items-center gap-3"
      >
        <a routerLink="/" class="text-decoration-none"><app-logo></app-logo></a>
        <nav class="d-flex flex-wrap gap-4 font-monospace small page-footer-nav" aria-label="Footer">
          <a routerLink="/">Home</a>
          <a routerLink="/quillquest">QuillQuest</a>
          <a routerLink="/oregon-universal-health-plan">Oregon health plan</a>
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
  currentDate = new Date();
}
