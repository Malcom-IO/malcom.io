import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuillquestShellComponent } from '../quillquest/quillquest-shell.component';

interface Source {
  label: string;
  href: string;
}

interface Comparison {
  name: string;
  /** Who proposed it, and when. */
  from: string;
  href?: string;
  buyIn: string;
  limit: string;
  medigap: string;
  advantage: string;
}

interface Part {
  title: string;
  what: string;
  /** The figure that shows what rides on it, then the sentence it sits in. */
  figure: string;
  why: string;
  sources: Source[];
  /** Glow classes, varied card to card. */
  glow: string;
}

const KFF_MA_BENEFITS: Source = {
  label: 'KFF, Medicare Advantage 2026',
  href: 'https://www.kff.org/medicare/medicare-advantage-premiums-out-of-pocket-limits-supplemental-benefits-and-prior-authorization/',
};
const CHOOSE_MEDICARE: Source = {
  label: 'Choose Medicare Act',
  href: 'https://www.govinfo.gov/content/pkg/BILLS-119s2032is/html/BILLS-119s2032is.htm',
};

/**
 * Marcus's proposal for a step-up tier of Medicare that people not on Medicare could
 * buy, that anyone on Medicare can join, and that replaces Medicare Advantage. An opinion
 * page and a working draft: every figure carries its source, what is not yet
 * worked out is listed as such, and the page asks readers to correct it.
 * He picked the name "Medicare Step-Up" over his first "Medicare+", which was
 * Part C's own name (Medicare+Choice) from 1997 to 2003.
 */
@Component({
  selector: 'app-medicare-step-up',
  imports: [RouterLink, QuillquestShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './health-care.scss',
  templateUrl: './medicare-step-up.component.html',
})
export class MedicareStepUpComponent {
  readonly updated = 'December 7, 2026';

  /** Earlier proposals, set against this one. No href marks this page's own row. */
  readonly comparisons: Comparison[] = [
    {
      name: 'Medicare Step-Up',
      from: 'This page',
      buyIn: 'Yes',
      limit: 'Yes, as a step-up tier',
      medigap: 'Kept, with a guaranteed alternative',
      advantage: 'Phased out',
    },
    {
      name: 'Choose Medicare Act',
      from: 'Senate, 2025',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s2032is/html/BILLS-119s2032is.htm',
      buyIn: 'Yes, called Part E',
      limit: 'Yes, $6,700',
      medigap: 'Untouched',
      advantage: 'Untouched',
    },
    {
      name: 'Medicare-X Choice Act',
      from: 'Senate, 2025',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s3369is/html/BILLS-119s3369is.htm',
      buyIn: 'Yes, on the marketplaces',
      limit: 'No',
      medigap: 'Untouched',
      advantage: 'Untouched',
    },
    {
      name: 'Medicare at 50 Act',
      from: 'Senate, 2021',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-117s1279is/xml/BILLS-117s1279is.xml',
      buyIn: 'Yes, ages 50 to 64',
      limit: 'No',
      medigap: 'Guaranteed for buy-in members',
      advantage: 'Open to buy-in members',
    },
    {
      name: 'Medicare for America Act',
      from: 'House, 2019',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-116hr2452ih/html/BILLS-116hr2452ih.htm',
      buyIn: 'Yes, and it enrolls many people automatically',
      limit: 'Up to $3,500, by income',
      medigap: 'Not addressed',
      advantage: 'Kept under a new name',
    },
    {
      name: 'Medicare Extra for All',
      from: 'Center for American Progress, 2018',
      href: 'https://www.americanprogress.org/article/medicare-extra-for-all/',
      buyIn: 'Yes, open to everyone',
      limit: 'In the new plan, by income',
      medigap: 'Not named; duplicate coverage barred',
      advantage: 'Kept under a new name',
    },
  ];

  readonly parts: Part[] = [
    {
      title: 'A yearly limit, and the extras Medicare Advantage plans have',
      what:
        'Medicare Step-Up sets a limit, in law, on what a member pays in a year. It also covers ' +
        'dental, vision and hearing care. Standard Medicare has no such limit, and it does ' +
        'not cover most dental care, routine eye exams or hearing aids.',
      figure: '$9,250',
      why: "is the most a Medicare Advantage plan may leave a member owing for in-network care in 2026. The average plan's limit is $5,421. A Senate bill would set $6,700 for standard Medicare.",
      sources: [
        KFF_MA_BENEFITS,
        CHOOSE_MEDICARE,
        { label: 'Medicare.gov, costs', href: 'https://www.medicare.gov/basics/costs/medicare-costs' },
        { label: 'Medicare.gov, dental', href: 'https://www.medicare.gov/coverage/dental-services' },
        { label: 'eye exams', href: 'https://www.medicare.gov/coverage/eye-exams-routine' },
        { label: 'hearing aids', href: 'https://www.medicare.gov/coverage/hearing-aids' },
      ],
      glow: 'glow-left',
    },
    {
      title: 'Open to anyone on Medicare, with no health questions',
      what:
        'Anyone on Medicare can move to Medicare Step-Up in any year, whatever their health. ' +
        "Medigap, the private policies people buy to cover standard Medicare's gaps, stays " +
        'for those who want it. But in most states a Medigap insurer can turn you down for ' +
        'being sick, outside a few sign-up windows. Medicare Step-Up cannot.',
      figure: '4 states',
      why: 'make Medigap insurers sell to everyone 65 and over, all year or once a year: Connecticut, Maine, Massachusetts and New York. The average Medigap policy cost $244 a month in 2025.',
      sources: [
        {
          label: 'KFF, Medigap rules',
          href: 'https://www.kff.org/medicare/medigap-guaranteed-issue-requirements-an-overview-of-federal-and-state-rules/',
        },
        {
          label: 'KFF, Medigap premiums',
          href: 'https://www.kff.org/medicare/issue-brief/key-facts-about-medigap-enrollment-and-premiums-for-medicare-beneficiaries/',
        },
        {
          label: 'Medicare.gov, buying Medigap',
          href: 'https://www.medicare.gov/health-drug-plans/medigap/ready-to-buy',
        },
      ],
      glow: 'glow-teal glow-tl',
    },
    {
      title: 'People not on Medicare can buy it',
      what:
        'Medicare Step-Up is sold on the Affordable Care Act marketplaces, such as ' +
        'HealthCare.gov, next to private plans, and employers can offer it. Standard Medicare ' +
        'is not sold this way: it has no yearly limit, and marketplace plans must have one. ' +
        'People on Medicare keep standard Medicare or choose Medicare Step-Up.',
      figure: '$10,000',
      why: 'a year is what one study estimated a Medicare buy-in would cost people aged 50 to 64 in 2022: about $8,000 less than a high-coverage (gold) marketplace plan for a 60-year-old. It also found premiums would rise 3% to 9% for people who stayed in individual-market plans. That estimate counted on Medicare paying less than private plans do; a plan paying hospitals more, as this one could, would cost more.',
      sources: [
        { label: 'RAND, 2019', href: 'https://www.rand.org/news/press/2019/11/18.html' },
        {
          label: 'HealthCare.gov, the limit',
          href: 'https://www.healthcare.gov/glossary/out-of-pocket-maximum-limit/',
        },
      ],
      glow: 'glow-blue glow-br',
    },
    {
      title: 'What people pay',
      what:
        "Members who buy in pay a premium set to cover that group's full cost, kept in a fund " +
        "separate from Medicare's. The usual marketplace subsidies apply, as they do to any " +
        'plan sold there. People on Medicare who step up pay a small added premium ' +
        'built like the one for doctor and outpatient coverage (Part B): members pay about a ' +
        'quarter of the added cost, with help for low incomes.',
      figure: '$202.90',
      why: 'a month is the standard Part B premium in 2026, about a quarter of what that coverage costs for people 65 and over. Taxes pay the rest. Three Senate bills that would let people buy into a Medicare-based plan each set the buy-in premium to cover its full cost.',
      sources: [
        {
          label: 'Federal Register, Part B 2026',
          href: 'https://www.govinfo.gov/content/pkg/FR-2025-11-19/html/2025-20251.htm',
        },
        {
          label: 'Medicare at 50 Act',
          href: 'https://www.govinfo.gov/content/pkg/BILLS-117s1279is/xml/BILLS-117s1279is.xml',
        },
        CHOOSE_MEDICARE,
        {
          label: 'Medicare-X Choice Act',
          href: 'https://www.govinfo.gov/content/pkg/BILLS-119s3369is/html/BILLS-119s3369is.htm',
        },
      ],
      glow: 'glow-violet glow-tl',
    },
    {
      title: 'Hospitals paid no more than 200% of Medicare',
      what:
        "For members who buy in, Medicare Step-Up pays hospitals a set percentage of Medicare's " +
        'rate, no higher than 200%: the cap that leads my eight changes to medical insurance. ' +
        'I have not picked the percentage. For members on Medicare it pays what Medicare ' +
        'pays now.',
      figure: '44%',
      why: "of the hospitals in one 2021 projection would be affected by a 200% cap on all private plans' prices, with an average revenue cut of 25% for those hospitals. Rural and critical access hospitals were exempt. In 2022, one study found, private plans paid hospitals 254% of Medicare on average. So a cap on every plan would mostly hit the hospitals that charge the most. One plan paying less moves far less money.",
      sources: [
        { label: 'CRFB, 2021', href: 'https://www.crfb.org/papers/capping-hospital-prices' },
        { label: 'RAND, 2022 data', href: 'https://www.rand.org/pubs/research_reports/RRA1144-2-v2.html' },
      ],
      glow: 'glow-amber glow-bl',
    },
  ];
}
