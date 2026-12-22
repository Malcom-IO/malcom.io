import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { QuillquestComponent } from './quillquest/quillquest.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { PrivacyComponent } from './privacy/privacy.component';
import { SeoData } from './shared/seo-title-strategy';

// Purpose-built 1200×630 share card (twitter:card is summary_large_image, so a
// square icon would get cropped). Regenerate with scripts/make-og-card.mjs if edited.
const QQ_OG_IMAGE = 'https://www.malcom.io/assets/quillquest/og-card.png';
// Health care share cards, so a shared health care link doesn't show the studio card.
// Regenerate with scripts/make-health-og-cards.mjs if edited.
const HEALTH_OG_IMAGE = 'https://www.malcom.io/assets/img/og-health-care.png';
const UHP_OG_IMAGE = 'https://www.malcom.io/assets/img/og-oregon-uhp.png';

// ------------------------------------------------------------------ JSON-LD
// The founder, linked both ways with ORG. `sameAs` names the canonical profiles so
// search engines (and anyone checking) can tell the real Marcus from a lookalike.
const PERSON_ID = 'https://www.malcom.io/#marcus';
const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Marcus Malcom',
  jobTitle: 'Founder & Principal Engineer',
  url: PERSON_ID,
  image: 'https://www.malcom.io/assets/img/marcus-640.webp',
  worksFor: { '@type': 'Organization', name: 'Malcom IO LLC', url: 'https://www.malcom.io/' },
  sameAs: ['https://www.linkedin.com/in/marcusmalcom/', 'https://github.com/Malcom-IO'],
};

const ORG = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Malcom IO',
  legalName: 'Malcom IO LLC',
  url: 'https://www.malcom.io/',
  logo: 'https://www.malcom.io/assets/img/logo.png',
  // No email here on purpose: the contact form (with Turnstile) is the ask, and
  // JSON-LD is the most scrapable place on the page to put an address.
  founder: { '@id': PERSON_ID },
  sameAs: ['https://github.com/Malcom-IO'],
  description:
    'Malcom IO designs, builds and runs custom software: healthcare systems built for 21 CFR ' +
    'Part 11 and HIPAA, web and mobile apps, and native Mac software.',
};

const WEBSITE = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Malcom IO',
  url: 'https://www.malcom.io/',
};

const QUILLQUEST_APP = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'QuillQuest',
  operatingSystem: 'iOS, Android',
  applicationCategory: 'EducationalApplication',
  // The app's own site, not this page. The product moved to its own domain,
  // quillquest.net, on 2026-09-04 (it lived at quillquest.malcom.io from 2026-08-04);
  // this page is the studio's marketing surface for it. (The page's own
  // canonical/og:url still resolve to /quillquest/.)
  url: 'https://quillquest.net/',
  image: QQ_OG_IMAGE,
  description:
    'A free learning game for grades 3–8: spelling, times tables and division, plus touch typing in ' +
    'the browser. The iOS and Android apps play offline. No ads, no tracking, and no accounts.',
  audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
  // Live on both stores — App Store (2026-07-15) + Google Play (2026-07-21).
  // InStock reflects that the app is now downloadable.
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
  publisher: { '@type': 'Organization', name: 'Malcom IO' },
};

export const routes: Routes = [
  {
    // Serve the homepage at the ROOT so the bare domain (the URL people share)
    // prerenders to dist/browser/index.html with real title/description/OG/JSON-LD
    // instead of a blank "Redirecting" stub. (description omitted → canonical
    // DEFAULT_DESCRIPTION from the SEO strategy.)
    path: '',
    component: HomeComponent,
    title: 'Malcom IO — Custom software, healthcare systems to Mac apps',
    data: {
      jsonLd: [ORG, PERSON, WEBSITE],
    } satisfies SeoData,
  },
  // Keep the old /home URL working — it redirects to the canonical root.
  { path: 'home', redirectTo: '', pathMatch: 'full' },
  {
    // The studio's marketing page for QuillQuest. The product's own site is
    // quillquest.net (a separate repo) — privacy, support and For Schools
    // live there and were retired from here on 2026-08-17; /support and /for-schools
    // 404 by design, no redirect stubs. /privacy is the STUDIO's own policy now (see
    // below) and links to quillquest.net/privacy for anyone who lands on it for the game.
    path: 'quillquest',
    component: QuillquestComponent,
    title: 'QuillQuest — Spelling, times tables, division & typing | Malcom IO',
    data: {
      ogTitle: 'QuillQuest',
      // Kept under ~155 chars so search results don't truncate it.
      description:
        'A free learning game for grades 3–8: spelling, times tables, division and touch ' +
        'typing. No ads, no tracking, no accounts. Play it at quillquest.net.',
      ogImage: QQ_OG_IMAGE,
      ogImageAlt: 'QuillQuest — spelling, times tables, division and touch typing for kids',
      jsonLd: QUILLQUEST_APP,
    } satisfies SeoData,
  },
  {
    // The studio's own policy (contact form only). QuillQuest's policy stays on
    // quillquest.net; this page links to it for anyone who lands here looking for it.
    path: 'privacy',
    component: PrivacyComponent,
    title: 'Privacy policy | Malcom IO',
    data: {
      description:
        'What www.malcom.io collects (only what you type into the contact form), how the form ' +
        'works, and how to ask for your message to be deleted.',
    } satisfies SeoData,
  },
  {
    // A civic explainer, not studio marketing: Oregon's proposed Universal Health
    // Plan in plain language, with a calculator built on the Governance Board's
    // published models. Lazy-loaded so the calculator stays out of the home bundle.
    // Not in the nav on purpose; it is reached by direct link.
    path: 'oregon-universal-health-plan',
    loadComponent: () =>
      import('./oregon-health-plan/oregon-health-plan.component').then(
        (m) => m.OregonHealthPlanComponent,
      ),
    title: 'Oregon Universal Health Plan, explained: coverage, taxes, costs | Malcom IO',
    data: {
      ogTitle: "Oregon's proposed Universal Health Plan, explained (unofficial)",
      ogImage: UHP_OG_IMAGE,
      ogImageAlt: "Oregon's Universal Health Plan, explained: who is covered, the five tax models, and what you would pay",
      // Kept under ~155 chars so search results don't truncate it.
      description:
        "Oregon's proposed Universal Health Plan in plain language: who is covered, the five " +
        'tax models, and a calculator for what your household would pay.',
    } satisfies SeoData,
  },
  {
    // Marcus's own view of the plan's financing and of how people sign up. A separate page on purpose:
    // the explainer above takes no position, and this one is labeled opinion.
    path: 'oregon-universal-health-plan/opinion',
    loadComponent: () =>
      import('./oregon-health-plan/oregon-opinion.component').then(
        (m) => m.OregonOpinionComponent,
      ),
    title: "Opinion: two things I would change in Oregon's Universal Health Plan | Malcom IO",
    data: {
      ogTitle: "Opinion: two things I would change in Oregon's Universal Health Plan",
      ogImage: HEALTH_OG_IMAGE,
      ogImageAlt: 'Health care is a mess. Here are some ideas. From a health care software engineer, with sources.',
      description:
        "One person's view of two parts of Oregon's proposed Universal Health Plan: pay for it " +
        "with the board's third model, changed three ways, and ask for proof at sign-up.",
    } satisfies SeoData,
  },
  {
    // An idea Marcus priced and does not recommend: a thinner public plan with a private
    // top-up. Unlisted on purpose: not linked from any page, not in the sitemap, noindex.
    path: 'oregon-universal-health-plan/floor-and-top-up',
    loadComponent: () =>
      import('./oregon-health-plan/oregon-floor.component').then((m) => m.OregonFloorComponent),
    title: 'Floor and top-up: an idea I ran the numbers on, and why I would not do it | Malcom IO',
    data: {
      ogTitle: 'Floor and top-up: an idea I ran the numbers on, and why I would not do it',
      ogImage: HEALTH_OG_IMAGE,
      ogImageAlt: 'Health care is a mess. Here are some ideas. From a health care software engineer, with sources.',
      description:
        "An idea I looked at, not a recommendation: a thinner public plan for Oregon's " +
        'Universal Health Plan with a private top-up, roughly priced, and why it falls short.',
      robots: 'noindex',
    } satisfies SeoData,
  },
  {
    // Marcus's health care writing, one card per idea. Not studio marketing and
    // not in the nav; the pages under it say whether they explain or argue.
    path: 'health-care',
    loadComponent: () =>
      import('./health-care/health-care.component').then((m) => m.HealthCareComponent),
    title: 'Health care ideas | Malcom IO',
    data: {
      ogTitle: 'Health care is a mess. Here are some ideas.',
      ogImage: HEALTH_OG_IMAGE,
      ogImageAlt: 'Health care is a mess. Here are some ideas. From a health care software engineer, with sources.',
      description:
        "Ideas from a health care software engineer: insurance, a public option, Medicare, " +
        "health records, direct primary care and Oregon's proposal. Each with sources.",
    } satisfies SeoData,
  },
  {
    // Opinion, and labeled a working draft: ten insurance reforms, hospital prices first.
    path: 'health-care/insurance-reforms',
    loadComponent: () =>
      import('./health-care/insurance-reforms.component').then(
        (m) => m.InsuranceReformsComponent,
      ),
    title: 'Opinion: ten changes to medical insurance | Malcom IO',
    data: {
      ogTitle: 'Opinion: ten changes to medical insurance',
      ogImage: HEALTH_OG_IMAGE,
      ogImageAlt: 'Health care is a mess. Here are some ideas. From a health care software engineer, with sources.',
      description:
        "One person's list of ten insurance reforms: cap hospital prices, let doctors define " +
        'standard care, fix prior approval and denials. Each with a source.',
    } satisfies SeoData,
  },
  {
    // Explainer, labeled a working draft: what building a public option would involve.
    path: 'health-care/public-option',
    loadComponent: () =>
      import('./health-care/public-option.component').then((m) => m.PublicOptionComponent),
    title: 'What a public option would actually take | Malcom IO',
    data: {
      ogTitle: 'What a public option would actually take',
      ogImage: HEALTH_OG_IMAGE,
      ogImageAlt: 'Health care is a mess. Here are some ideas. From a health care software engineer, with sources.',
      description:
        'The seven decisions that shape a public option, what Medicare already has, and ' +
        'what Washington, Colorado and Nevada have learned. Each figure with a source.',
    } satisfies SeoData,
  },
  {
    // Opinion, labeled a working draft: a step-up Medicare tier people not on Medicare
    // could buy, open to anyone on Medicare, with Medicare Advantage phased out.
    path: 'health-care/medicare-step-up',
    loadComponent: () =>
      import('./health-care/medicare-step-up.component').then((m) => m.MedicareStepUpComponent),
    title: 'Opinion: Medicare Step-Up, a fuller Medicare anyone could choose | Malcom IO',
    data: {
      ogTitle: 'Opinion: Medicare Step-Up, a fuller Medicare anyone could choose',
      ogImage: HEALTH_OG_IMAGE,
      ogImageAlt: 'Health care is a mess. Here are some ideas. From a health care software engineer, with sources.',
      description:
        "One person's proposal: a Medicare tier with a yearly limit on costs, open to people not " +
        'on Medicare, with Medicare Advantage phased out. Each figure with a source.',
    } satisfies SeoData,
  },
  {
    // Opinion, labeled a working draft: records exchange has standards, a law and a
    // national network, but no duty to answer most requests. Three changes.
    path: 'health-care/health-records',
    loadComponent: () =>
      import('./health-care/health-records.component').then((m) => m.HealthRecordsComponent),
    title: "Opinion: getting health records out shouldn't be this hard | Malcom IO",
    data: {
      ogTitle: "Opinion: getting health records out shouldn't be this hard",
      ogImage: HEALTH_OG_IMAGE,
      ogImageAlt: 'Health care is a mess. Here are some ideas. From a health care software engineer, with sources.',
      description:
        "One person's proposal: the standards and the network for sharing health records " +
        'exist, but most kinds of request can go unanswered. Three changes, each figure with a source.',
    } satisfies SeoData,
  },
  {
    // Opinion, labeled a working draft: direct primary care as a big part of the
    // fix, with the payment kept direct and a public plan changed to make room.
    path: 'health-care/direct-primary-care',
    loadComponent: () =>
      import('./health-care/direct-primary-care.component').then(
        (m) => m.DirectPrimaryCareComponent,
      ),
    title: 'Opinion: direct primary care for everyone, not just people who can pay twice | Malcom IO',
    data: {
      ogTitle: 'Opinion: direct primary care for everyone, not just people who can pay twice',
      ogImage: HEALTH_OG_IMAGE,
      ogImageAlt: 'Health care is a mess. Here are some ideas. From a health care software engineer, with sources.',
      description:
        "One person's case for direct primary care: a flat monthly fee paid to your doctor, " +
        'and seven changes so insurance makes room for it. Each figure with a source.',
    } satisfies SeoData,
  },
  {
    // GitHub Pages answers an unknown address with 404.html, the app's empty shell,
    // and a real 404 status. Say so instead of quietly showing the homepage.
    path: '**',
    component: NotFoundComponent,
    title: 'Page not found | Malcom IO',
    data: { robots: 'noindex' } satisfies SeoData,
  },
];
