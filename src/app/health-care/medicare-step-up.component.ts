import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuillquestShellComponent } from '../quillquest/quillquest-shell.component';
import { HEALTH_PACKAGE } from './health-package';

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

interface Point {
  label: string;
  text: string;
}

/** One open question, as short points. */
interface OpenItem {
  title: string;
  points: string[];
  sources: Source[];
  /** A closing line that ends in a link to another page on this site. */
  link?: { lead: string; label: string; route: string };
}

interface Part {
  title: string;
  /** One sentence, then the details as short labeled points. */
  lead: string;
  points: Point[];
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
  readonly updated = 'December 21, 2026';
  readonly healthPackage = HEALTH_PACKAGE;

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
      from: 'Senator Merkley of Oregon, 2025',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s2032is/html/BILLS-119s2032is.htm',
      buyIn: 'Yes, called Part E',
      limit: 'Yes, $6,700',
      medigap: 'Untouched',
      advantage: 'Untouched',
    },
    {
      name: 'Medicare-X Choice Act',
      from: 'Senator Bennet of Colorado, 2025',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s3369is/html/BILLS-119s3369is.htm',
      buyIn: 'Yes, on the marketplaces',
      limit: 'Not for standard Medicare',
      medigap: 'Untouched',
      advantage: 'Untouched',
    },
    {
      name: 'Medicare at 50 Act',
      from: 'Senator Baldwin of Wisconsin, 2026',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s5700is/html/BILLS-119s5700is.htm',
      buyIn: 'Yes, ages 50 to 64',
      limit: 'No',
      medigap: 'Guaranteed for buy-in members',
      advantage: 'Open to buy-in members',
    },
    {
      name: 'Medicare Expansion and Lowering Costs Now Act',
      from: 'Representative Krishnamoorthi of Illinois, 2026',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119hr7909ih/html/BILLS-119hr7909ih.htm',
      buyIn: 'Yes, ages 50 to 64',
      limit: 'No, but a public add-on covers most cost sharing',
      medigap: 'Guaranteed for buy-in members when they sign up',
      advantage: 'Open to buy-in members',
    },
    {
      name: 'Medicare Cost Cap Act',
      from: 'Senator Blunt Rochester of Delaware, with Senators Wyden and Merkley of Oregon, 2026',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s4886is/html/BILLS-119s4886is.htm',
      buyIn: 'No',
      limit: 'Yes, $5,000 from 2028, in standard Medicare',
      medigap: 'Untouched',
      advantage: 'Untouched',
    },
    {
      name: 'Medicare for All Act',
      from: 'Senator Sanders of Vermont, 2025',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s1506is/html/BILLS-119s1506is.htm',
      buyIn: 'Yes, at 55, then 45, then 35, over three years; everyone is covered in the fourth',
      limit: '$1,500 during those years, then almost no cost sharing',
      medigap: 'Guaranteed during those years',
      advantage: 'Ends, along with private coverage that duplicates it',
    },
    {
      name: 'Medicare for America Act',
      from: 'Representative DeLauro of Connecticut, 2019; brought back in 2026',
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
      limit: 'In the new program, by income',
      medigap: 'Not named; duplicate coverage barred',
      advantage: 'Kept under a new name',
    },
  ];

  readonly parts: Part[] = [
    {
      title: 'A yearly limit, and the extras Medicare Advantage has',
      lead: 'Medicare Step-Up sets a limit, in law, on what a member pays in a year.',
      points: [
        { label: 'Also covered', text: 'It also covers dental, vision and hearing care.' },
        {
          label: 'Standard Medicare',
          text: 'It has no such limit, and it does not cover most dental care, routine eye exams or hearing aids.',
        },
      ],
      figure: '$9,250',
      why: "is the most Medicare Advantage may leave a member owing for in-network care in 2026. The average limit is $5,421. Two Senate bills would put a limit in standard Medicare: $5,000 from 2028 in the Medicare Cost Cap Act, whose sponsors include Senators Ron Wyden and Jeff Merkley of Oregon, and $6,700 in Senator Merkley's Choose Medicare Act. Senator Bernie Sanders of Vermont has a bill to add dental, hearing and vision.",
      sources: [
        KFF_MA_BENEFITS,
        CHOOSE_MEDICARE,
        { label: 'Medicare Cost Cap Act', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s4886is/html/BILLS-119s4886is.htm' },
        { label: 'Dental, hearing and vision bill', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s939is/html/BILLS-119s939is.htm' },
        { label: 'Medicare.gov, costs', href: 'https://www.medicare.gov/basics/costs/medicare-costs' },
        { label: 'Medicare.gov, dental', href: 'https://www.medicare.gov/coverage/dental-services' },
        { label: 'eye exams', href: 'https://www.medicare.gov/coverage/eye-exams-routine' },
        { label: 'hearing aids', href: 'https://www.medicare.gov/coverage/hearing-aids' },
      ],
      glow: 'glow-left',
    },
    {
      title: 'Open to anyone on Medicare, with no health questions',
      lead: 'Anyone on Medicare can move to Medicare Step-Up in any year, whatever their health.',
      points: [
        {
          label: 'Medigap stays',
          text: 'Medigap, the private policies people buy to cover standard Medicare’s gaps, stays for those who want it.',
        },
        {
          label: 'Today',
          text: 'In most states a Medigap insurer can turn you down for being sick, outside a few sign-up windows.',
        },
        { label: 'The difference', text: 'Medicare Step-Up cannot.' },
        {
          label: 'Closest bill',
          text: 'The Close the Medigap Act, from Representative Lloyd Doggett of Texas, would make Medigap insurers sell to everyone on Medicare. It is not law and has not had a vote.',
        },
      ],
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
        { label: 'Close the Medigap Act', href: 'https://www.govinfo.gov/content/pkg/BILLS-119hr610ih/html/BILLS-119hr610ih.htm' },
      ],
      glow: 'glow-teal glow-tl',
    },
    {
      title: 'People not on Medicare can buy it',
      lead: 'Medicare Step-Up is sold on the Affordable Care Act marketplaces, such as HealthCare.gov, next to private insurance.',
      points: [
        { label: 'Employers', text: 'They can offer it.' },
        {
          label: 'Standard Medicare',
          text: 'It is not sold this way: it has no yearly limit, and marketplace insurance must have one.',
        },
        {
          label: 'People on Medicare',
          text: 'They keep standard Medicare or choose Medicare Step-Up.',
        },
      ],
      figure: '$10,000',
      why: 'a year is what one study estimated a Medicare buy-in would cost people aged 50 to 64 in 2022: about $8,000 less than high-coverage (gold) marketplace insurance for a 60-year-old. It also found premiums would rise 3% to 9% for people who stayed in individual-market insurance. That estimate counted on Medicare paying less than private insurers do; a buy-in paying hospitals more, as this one could, would cost more.',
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
      lead: 'Members who buy in pay a premium set to cover that group’s full cost.',
      points: [
        { label: 'A separate fund', text: 'That premium is kept in a fund separate from Medicare’s.' },
        {
          label: 'Subsidies',
          text: 'The usual marketplace subsidies apply, as they do to anything sold there.',
        },
        {
          label: 'People on Medicare',
          text: 'Those who step up pay a small added premium, built like the one for doctor and outpatient coverage (Part B).',
        },
        {
          label: 'Their share',
          text: 'They pay about a quarter of the added cost, with help for low incomes.',
        },
      ],
      figure: '$202.90',
      why: 'a month is the standard Part B premium in 2026, about a quarter of what that coverage costs for people 65 and over. Taxes pay the rest. Three Senate bills that would let people buy into Medicare-based coverage each set the buy-in premium to cover its full cost.',
      sources: [
        {
          label: 'Federal Register, Part B 2026',
          href: 'https://www.govinfo.gov/content/pkg/FR-2025-11-19/html/2025-20251.htm',
        },
        {
          label: 'Medicare at 50 Act',
          href: 'https://www.govinfo.gov/content/pkg/BILLS-119s5700is/html/BILLS-119s5700is.htm',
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
      lead: 'For members who buy in, Medicare Step-Up pays hospitals a set percentage of Medicare’s rate, no higher than 200%.',
      points: [
        {
          label: 'The cap',
          text: 'The 200% is the cap that leads my ten changes to medical insurance.',
        },
        { label: 'Not picked', text: 'I have not picked the percentage.' },
        {
          label: 'Members on Medicare',
          text: 'For them it pays what Medicare pays now.',
        },
      ],
      figure: '44%',
      why: "of the hospitals in one 2021 projection would be affected by a 200% cap on all private insurers' prices, with an average revenue cut of 25% for those hospitals. Rural and critical access hospitals were exempt. In 2022, one study found, private insurers paid hospitals 254% of Medicare on average. So a cap that applies to every insurer would mostly hit the hospitals that charge the most. One program paying less moves far less money.",
      sources: [
        { label: 'CRFB, 2021', href: 'https://www.crfb.org/papers/capping-hospital-prices' },
        { label: 'RAND, 2022 data', href: 'https://www.rand.org/pubs/research_reports/RRA1144-2-v2.html' },
      ],
      glow: 'glow-amber glow-bl',
    },
  ];
  /** What is not worked out yet, one card each. */
  readonly open: OpenItem[] = [
    {
      title: 'The limit and the premium',
      points: [
        'I have not picked the yearly limit or the size of the added premium for people on Medicare.',
        'Most Medicare Advantage members pay no extra premium today, so any new bill is the hardest part.',
        'In 2019 the Congressional Budget Office put adding dental, vision and hearing to Medicare at $358 billion over ten years.',
      ],
      sources: [
        {
          label: 'KFF, citing CBO',
          href: 'https://www.kff.org/health-costs/dental-hearing-and-vision-costs-and-coverage-among-medicare-beneficiaries-in-traditional-medicare-and-medicare-advantage/',
        },
      ],
    },
    {
      title: 'Whether the savings cover it',
      points: [
        'The extra spending on Medicare Advantage helps fund the extras Medicare Step-Up would have to match.',
        'So closing it is not automatically a saving.',
        'I have not run the numbers.',
      ],
      sources: [],
    },
    {
      title: 'Signing up only when sick',
      points: [
        'If anyone can join in any year, people could wait until they need it.',
        'That takes a late-joiner charge or automatic sign-up.',
      ],
      sources: [],
    },
    {
      title: 'Drugs, and members who buy in',
      points: [
        'I have not said whether Medicare Step-Up includes drug coverage or leaves it separate (Part D).',
        'I have not said how it adds the maternity and children’s care that marketplace insurance must cover.',
      ],
      sources: [],
    },
    {
      title: 'Whether it is cheaper',
      points: [
        'I have not picked what it pays hospitals under the 200% cap.',
        'Near the cap its premium may not beat private insurers’.',
        'Washington’s public option is capped at 160% of Medicare overall. Its average premiums were not lower than the rest of the marketplace’s until 2023, its third year.',
      ],
      sources: [
        {
          label: 'Washington cost board, 2023',
          href: 'https://app.leg.wa.gov/ReportsToTheLegislature/Home/GetPDF?fileName=HCCTB+Cascade+Select+Public+Option+Report_cc9df888-ee2a-4d92-9dfd-6030a5f2b9ea.pdf',
        },
      ],
    },
    {
      title: 'Medigap beside Medicare Step-Up',
      points: [
        'Some Medigap policies leave their holders owing almost nothing, and insurers can still turn sick people down.',
        'So healthier people may keep buying Medigap while sicker people join Medicare Step-Up, which would raise its cost.',
        'I have not worked out how to balance that.',
      ],
      sources: [
        {
          label: 'KFF, Medigap rules',
          href: 'https://www.kff.org/medicare/medigap-guaranteed-issue-requirements-an-overview-of-federal-and-state-rules/',
        },
        {
          label: 'KFF, on Medigap',
          href: 'https://www.kff.org/medicare/issue-brief/key-facts-about-medigap-enrollment-and-premiums-for-medicare-beneficiaries/',
        },
      ],
    },
    {
      title: 'What it does to hospitals',
      points: [
        'In 2024 hospitals lost 12.1% on standard Medicare patients, and those rated relatively efficient lost a median of 1%.',
        'Across all payers, hospitals’ operating margin was 6.5%.',
        'Coverage that pays less than private insurers, and draws members from them, would cut hospital revenue.',
      ],
      sources: [
        {
          label: 'MedPAC, 2026',
          href: 'https://www.medpac.gov/wp-content/uploads/2026/03/Mar26_Ch3_MedPAC_Report_To_Congress_SEC.pdf',
        },
      ],
    },
    {
      title: 'Two groups that need their own path',
      points: [
        'Nearly 8.2 million people are in Medicare Advantage coverage built for special needs, many of them also on Medicaid.',
        'About 5.7 million get Medicare Advantage through a former employer or union.',
      ],
      sources: [
        {
          label: 'KFF, 2026',
          href: 'https://www.kff.org/medicare/medicare-advantage-enrollment-update-and-key-trends/',
        },
      ],
    },
    {
      title: 'Doctors, and who has to take it',
      points: [
        'I have not said what Medicare Step-Up pays doctors.',
        'I have not said whether doctors who take Medicare must take members who buy in. The Choose Medicare Act says they must.',
      ],
      sources: [CHOOSE_MEDICARE],
    },
    {
      title: 'Marketplace subsidies',
      points: [
        'A cheaper public choice can shrink the subsidy for people who stay with private insurers.',
      ],
      sources: [],
      link: {
        lead: 'That is decision 7 on the',
        label: 'public option page',
        route: '/health-care/public-option',
      },
    },
  ];
}
