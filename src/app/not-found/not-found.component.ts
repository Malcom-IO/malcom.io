import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuillquestShellComponent } from '../quillquest/quillquest-shell.component';

/** Shown for any address the site does not have. */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink, QuillquestShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .missing {
      padding: 9rem 0 6rem;
    }
    .missing-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
  `,
  template: `
    <app-quillquest-shell>
      <section class="missing">
        <div class="container">
          <p class="eyebrow">Page not found</p>
          <h1 class="h-section">There is nothing at this address.</h1>
          <p class="lead-lg mb-4">
            The link may be old or mistyped. If you followed it from this site,
            <a [routerLink]="['/']" fragment="contact">let us know</a>.
          </p>
          <div class="missing-actions">
            <a routerLink="/" class="btn btn-primary">Go to the homepage</a>
            <a routerLink="/health-care" class="btn btn-outline-light">Health care ideas</a>
            <a routerLink="/quillquest" class="btn btn-outline-light">QuillQuest</a>
          </div>
        </div>
      </section>
    </app-quillquest-shell>
  `,
})
export class NotFoundComponent {}
