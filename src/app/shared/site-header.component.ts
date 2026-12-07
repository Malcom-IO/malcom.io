import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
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
  template: `
    <header id="header">
      <nav class="navbar fixed-top malcom-navbar" aria-label="Primary">
        <div class="container flex-nowrap">
          <a class="navbar-brand" routerLink="/" aria-label="Malcom IO home"><app-logo></app-logo></a>
          <ul class="navbar-nav ms-auto flex-row align-items-center site-nav">
            <li class="nav-item d-none d-md-block">
              <a class="nav-link" [routerLink]="['/']" fragment="products">Products</a>
            </li>
            <li class="nav-item">
              <a
                class="nav-link"
                routerLink="/health-care"
                [class.active]="inHealthCare"
                [attr.aria-current]="inHealthCare ? 'true' : null"
                ><span class="d-none d-sm-inline">Health care ideas</span
                ><span class="d-sm-none">Health care</span></a
              >
            </li>
            <li class="nav-item">
              <a class="btn btn-primary btn-sm nav-cta" [routerLink]="['/']" fragment="contact"
                ><span class="d-none d-sm-inline">Start a project</span
                ><span class="d-sm-none">Contact</span></a
              >
            </li>
            <li class="nav-item d-flex"><app-theme-toggle></app-theme-toggle></li>
          </ul>
        </div>
      </nav>
    </header>
  `,
})
export class SiteHeaderComponent {
  private readonly path = inject(Router).url.split(/[?#]/)[0];
  readonly inHealthCare = HEALTH_CARE_PATHS.some(
    (p) => this.path === p || this.path.startsWith(p + '/'),
  );
}
