import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LogoComponent } from './logo.component';
import { ThemeToggleComponent } from './theme-toggle.component';

/** Paths that belong to the health care writing, so its menu item shows as current. */
const HEALTH_CARE_PATHS = ['/health-care', '/oregon-universal-health-plan'];

/**
 * The one top menu, on every page: the homepage and every page in the shell.
 * Before 2026-12-07 the homepage and the other pages each had their own, and
 * neither reached the health care pages.
 */
@Component({
  selector: 'app-site-header',
  imports: [RouterLink, LogoComponent, ThemeToggleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeAndFocus()',
    '(document:click)': 'clickedOutside($event)',
  },
  template: `
    <header id="header">
      <nav class="navbar fixed-top malcom-navbar" aria-label="Primary">
        <div class="container flex-nowrap">
          <a class="navbar-brand" routerLink="/" aria-label="Malcom IO home"><app-logo></app-logo></a>
          <!-- Phones: the theme switch and a menu button; the links move into a panel. -->
          <div class="site-nav-phone d-md-none">
            <app-theme-toggle></app-theme-toggle>
            <button
              type="button"
              class="menu-toggle"
              [attr.aria-controls]="open() ? 'site-menu' : null"
              [attr.aria-expanded]="open()"
              (click)="open.set(!open())"
            >
              <span class="menu-toggle-bars" aria-hidden="true"></span>
              <span class="visually-hidden">Menu</span>
            </button>
          </div>
          <ul class="navbar-nav ms-auto flex-row align-items-center site-nav d-none d-md-flex">
            <li class="nav-item">
              <a class="nav-link" [routerLink]="['/']" fragment="products">Products</a>
            </li>
            <li class="nav-item">
              <a
                class="nav-link"
                routerLink="/health-care"
                [class.active]="inHealthCare"
                [attr.aria-current]="inHealthCare ? 'true' : null"
                >Health care ideas</a
              >
            </li>
            <li class="nav-item">
              <a class="btn btn-primary btn-sm nav-cta" [routerLink]="['/']" fragment="contact"
                >Start a project</a
              >
            </li>
            <li class="nav-item d-flex"><app-theme-toggle></app-theme-toggle></li>
          </ul>
        </div>
        @if (open()) {
          <!-- Dims the page so the panel reads as a menu on top of it; a tap closes. -->
          <div class="site-menu-scrim d-md-none" aria-hidden="true" (click)="close()"></div>
          <div id="site-menu" class="site-menu d-md-none">
            <ul class="container list-unstyled">
              <li><a [routerLink]="['/']" fragment="products" (click)="closeAndFocus()"
                  >Products<span class="menu-chevron" aria-hidden="true">&rsaquo;</span></a
                ></li>
              <li>
                <a
                  routerLink="/health-care"
                  [class.active]="inHealthCare"
                  [attr.aria-current]="inHealthCare ? 'true' : null"
                  (click)="closeAndFocus()"
                  >Health care ideas<span class="menu-chevron" aria-hidden="true">&rsaquo;</span></a
                >
              </li>
              <li>
                <a class="btn btn-primary site-menu-cta" [routerLink]="['/']" fragment="contact" (click)="closeAndFocus()"
                  >Start a project</a
                >
              </li>
            </ul>
          </div>
        }
      </nav>
    </header>
  `,
})
export class SiteHeaderComponent {
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  /** The phone menu panel. Closed on a link, Escape, or a tap outside the bar. */
  readonly open = signal(false);

  close(): void {
    this.open.set(false);
  }

  /** Escape, or a menu link: close, and put focus back on the menu button. */
  closeAndFocus(): void {
    if (!this.open()) return;
    this.close();
    this.host.querySelector<HTMLElement>('.menu-toggle')?.focus({ preventScroll: true });
  }

  clickedOutside(event: Event): void {
    if (this.open() && !this.host.contains(event.target as Node)) this.close();
  }

  private readonly path = inject(Router).url.split(/[?#]/)[0];
  readonly inHealthCare = HEALTH_CARE_PATHS.some(
    (p) => this.path === p || this.path.startsWith(p + '/'),
  );
}
