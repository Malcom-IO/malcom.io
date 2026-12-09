import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import {
  provideRouter,
  withInMemoryScrolling,
  withNavigationErrorHandler,
  TitleStrategy,
} from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { SeoTitleStrategy } from './shared/seo-title-strategy';
import { recoverFromStaleChunk } from './shared/stale-chunk';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withInMemoryScrolling({
        anchorScrolling: 'enabled',
        scrollPositionRestoration: 'enabled',
      }),
      // A page left open across a deploy asks for route files that are gone, and
      // the click does nothing. Load the target as a full page instead.
      withNavigationErrorHandler((failure) => {
        if (typeof window !== 'undefined') {
          let storage: Storage | null = null;
          try {
            storage = window.sessionStorage;
          } catch {
            // Blocked storage: recover without the repeat guard.
          }
          recoverFromStaleChunk(failure.error, failure.url, window.location, storage);
        }
      }),
    ),
    provideHttpClient(),
    provideClientHydration(),
    { provide: TitleStrategy, useClass: SeoTitleStrategy },
  ],
};
