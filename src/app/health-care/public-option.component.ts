import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuillquestShellComponent } from '../quillquest/quillquest-shell.component';

interface Source {
  label: string;
  href: string;
}

interface Point {
  label: string;
  text: string;
}

/** A small bar chart: each bar is its value as a share of the longest. */
interface Bars {
  caption: string;
  rows: { label: string; value: string; percent: number; tone: 'good' | 'warn' | 'plain' }[];
}

/** One bill, set against the first five decisions. */
interface Comparison {
  name: string;
  from: string;
  href: string;
  runs: string;
  pays: string;
  mustTake: string;
  whoBuys: string;
  ownWay: string;
}

interface Decision {
  title: string;
  bars?: Bars;
  /** One or two short sentences, then the details as lists. */
  lead: string;
  /** When the choice is between named models, each gets its own line. */
  options?: { name: string; text: string }[];
  /** The rest of the decision, as short labeled points. */
  points?: Point[];
  /** The figure that shows what rides on the choice, then the sentence it sits in. */
  figure: string;
  why: string;
  /** What else the figure's source says, as short labeled points under it. */
  notes?: Point[];
  sources: Source[];
  /** Glow classes, varied card to card. */
  glow: string;
}

interface StateResult {
  state: string;
  plan: string;
  /** Labeled rows: who can buy it, who runs it, Medicare's role, the price rule, help paying. */
  facts: { label: string; text: string }[];
  results: string[];
  lesson: string;
  sources: Source[];
  glow: string;
}

const CBO_2021: Source = { label: 'CBO, 2021', href: 'https://www.cbo.gov/publication/57020' };

/**
 * What it would take to build a public option: the decisions that define one,
 * what Medicare already has, and what three states have learned. An explainer
 * and a working draft: it takes no side, every figure carries its source, and
 * the page asks readers to correct it.
 */
@Component({
  selector: 'app-public-option',
  imports: [RouterLink, QuillquestShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './health-care.scss',
  templateUrl: './public-option.component.html',
})
export class PublicOptionComponent {
  readonly updated = 'December 11, 2026';

  /** Bills in the 2025-2026 Congress, by the first five decisions. */
  readonly comparisons: Comparison[] = [
    {
      name: 'Choose Medicare Act',
      from: 'Senator Merkley of Oregon, 2025',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s2032is/html/BILLS-119s2032is.htm',
      runs: 'The federal health department, as a new Medicare Part E',
      pays: 'Negotiated: no lower than Medicare, no higher than the marketplace average',
      mustTake: 'Yes, if they take Medicare',
      whoBuys: 'People not on Medicare or Medicaid, and employers of any size',
      ownWay: 'Premiums cover it, after $2 billion to start',
    },
    {
      name: 'Medicare-X Choice Act',
      from: 'Senator Bennet of Colorado, 2025',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s3369is/html/BILLS-119s3369is.htm',
      runs: 'The federal health department',
      pays: 'Medicare’s rates, up to 50% more in rural areas',
      mustTake: 'Yes, if they take Medicare',
      whoBuys: 'People buying their own coverage, and small employers',
      ownWay: 'Premiums cover it, after $1 billion to start',
    },
    {
      name: 'Medicare at 50 Act',
      from: 'Senator Baldwin of Wisconsin, 2026',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s5700is/html/BILLS-119s5700is.htm',
      runs: 'Medicare itself',
      pays: 'Medicare’s rates',
      mustTake: 'Those who take Medicare',
      whoBuys: 'People aged 50 to 64',
      ownWay: 'Premiums set to the average cost, in a fund of their own',
    },
    {
      name: 'State Public Option Act',
      from: 'Senator Schatz of Hawaii, 2025',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s2073is/html/BILLS-119s2073is.htm',
      runs: 'Each state, through Medicaid',
      pays: 'Medicaid’s rates, with primary care at Medicare’s',
      mustTake: 'Not set in the bill',
      whoBuys: 'State residents without other coverage',
      ownWay: 'Premiums capped at 8.5% of income; the public pays the rest',
    },
    {
      name: 'Medicare for All Act',
      from: 'Senator Sanders of Vermont, 2025',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s1506is/html/BILLS-119s1506is.htm',
      runs: 'The federal health department',
      pays: 'Yearly budgets for hospitals, and a fee schedule based on Medicare’s',
      mustTake: 'Providers sign an agreement and cannot bill patients extra',
      whoBuys: 'Everyone is covered by the fourth year; a buy-in and a public option on the marketplace come first',
      ownWay: 'No premiums; paid from public funds',
    },
  ];

  readonly decisions: Decision[] = [
    {
      title: 'Who runs it',
      lead: 'There are three models.',
      options: [
        {
          name: 'A federal program.',
          text: "Run by the Department of Health and Human Services, as in the House's 2009 bill and in the Choose Medicare Act from Senator Jeff Merkley of Oregon.",
        },
        {
          name: 'Medicare, opened up.',
          text: 'To people aged 50 to 64, as in the Medicare at 50 Act from Senator Tammy Baldwin of Wisconsin.',
        },
        {
          name: 'State rules for private insurers.',
          text: 'The state sets payment and premium rules, and private insurers sell the coverage, as in Washington, Colorado and Nevada.',
        },
      ],
      figure: '$2 billion',
      why: 'in start-up money for the federal public option in the 2009 House bill, plus enough to hold 90 days of claims in reserve, all to be repaid from premiums over ten years.',
      sources: [
        {
          label: 'H.R. 3962, sections 321 and 322',
          href: 'https://www.govinfo.gov/content/pkg/BILLS-111hr3962eh/html/BILLS-111hr3962eh.htm',
        },
        { label: 'Choose Medicare Act', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s2032is/html/BILLS-119s2032is.htm' },
        { label: 'Medicare at 50 Act', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s5700is/html/BILLS-119s5700is.htm' },
      ],
      glow: 'glow-left',
    },
    {
      title: 'What it pays doctors and hospitals',
      lead: 'There are three choices, and this one drives almost everything else.',
      options: [
        { name: "Medicare's rates.", text: 'What Medicare pays today.' },
        {
          name: 'Medicare plus a markup.',
          text: 'The Congressional Budget Office (CBO) used 120% and 150% of Medicare as examples.',
        },
        {
          name: 'Negotiated rates.',
          text: 'Bargained with doctors and hospitals, the way an insurer does.',
        },
      ],
      figure: 'About double',
      why: "Medicare's rates: what commercial insurers paid hospitals in 2020.",
      notes: [
        { label: 'Doctors', text: 'They paid doctors about 25% more than Medicare.' },
        {
          label: 'In 2009',
          text: 'CBO estimated that a public option paying hospitals Medicare rates, and doctors 5% more, would be about 10% cheaper than typical private insurance.',
        },
      ],
      sources: [
        CBO_2021,
        {
          label: 'CBO, July 2009',
          href: 'https://www.kff.org/wp-content/uploads/sites/2/2009/12/trirangel.pdf',
        },
      ],
      glow: 'glow-blue glow-tl',
    },
    {
      title: 'Whether doctors and hospitals have to take it',
      lead:
        'Low rates with voluntary participation can leave a public option with no network. There are ' +
        'three ways to fill it.',
      options: [
        {
          name: 'Tie it to Medicare.',
          text: "Anyone who takes Medicare patients must take the public option's too.",
        },
        { name: 'Require contracts.', text: 'Hospitals must sign with the public option when it offers.' },
        { name: 'Pay enough.', text: 'Set rates high enough that they sign up on their own.' },
      ],
      figure: 'Under 2,000',
      why: "people joined Washington's public option in its first year, when it was sold in 19 of 39 counties.",
      notes: [
        {
          label: 'What followed',
          text: "A 2021 law then said that where a county had no public option, hospitals paid by the state's employee coverage or Medicaid had to contract with one.",
        },
      ],
      sources: [
        {
          label: 'Georgetown CHIR, 2021',
          href: 'https://chir.georgetown.edu/fixer-upper-washington-state-enacts-legislation-boost-public-option/',
        },
      ],
      glow: 'glow-teal glow-br',
    },
    {
      title: 'Who can buy it',
      lead: 'The wider the door, the bigger the effect, in both directions.',
      options: [
        {
          name: 'Marketplace buyers.',
          text: 'People buying their own coverage, as in the 2009 bill, which also let some employers send their workers there.',
        },
        { name: 'People aged 50 to 64.', text: 'As in Medicare buy-in bills.' },
        { name: 'Employers too.', text: 'Any employer could offer it to its workers, as in the Choose Medicare Act.' },
      ],
      figure: '$155 billion',
      why: "in added federal deficits over 2026 to 2031, CBO estimated, to lower Medicare's age to 60.",
      notes: [
        {
          label: 'Who joins',
          text: 'Medicare would gain 7.3 million people, but only 0.4 million fewer would be uninsured: most would switch from other coverage.',
        },
        {
          label: 'Not a buy-in',
          text: "The new members would get Medicare's usual subsidies instead of paying the full cost.",
        },
      ],
      sources: [{ label: 'CBO, 2022', href: 'https://www.cbo.gov/publication/57918' }],
      glow: 'glow-amber glow-tl',
    },
    {
      title: 'Whether it pays its own way',
      lead:
        "Most designs make premiums cover the public option's costs, after a start-up loan. Two things " +
        'then need rules.',
      options: [
        { name: 'Shortfalls.', text: 'What happens when premiums fall short of costs.' },
        {
          name: 'Sicker members.',
          text: 'Whether the public option shares in the payments that move money between insurers based on how sick their members are.',
        },
      ],
      figure: 'Somewhat higher',
      why: 'premiums than the private average, CBO expected in 2009, for a public option that negotiated its rates.',
      notes: [
        {
          label: 'Why',
          text: 'It would do less to limit the care members use, and would draw sicker members.',
        },
        { label: 'Size', text: 'CBO projected about 6 million members.' },
      ],
      sources: [
        {
          label: 'CBO, October 2009',
          href: 'https://webharvest.gov/congress111th/20101205040640/http://cbo.gov/ftpdocs/106xx/doc10688/hr3962Rangel.pdf',
        },
        CBO_2021,
      ],
      glow: 'glow-rose',
    },
    {
      title: 'What it costs to run',
      lead: 'CBO expects it to cost more to run than traditional Medicare, the part the government runs itself.',
      points: [
        { label: 'Why', text: 'It would be smaller than Medicare.' },
        {
          label: 'Like an insurer',
          text: "If it negotiated rates, built networks and advertised like an insurer, its costs could be similar to private insurers'.",
        },
      ],
      // Bar lengths are shares of 12%.
      bars: {
        caption: 'Share of spending that went to administration, 2020',
        rows: [
          { label: 'Traditional Medicare', value: '2%', percent: 17, tone: 'good' },
          { label: 'Private insurers, profit included', value: '12%', percent: 100, tone: 'warn' },
        ],
      },
      figure: '2% vs 12%',
      why: 'of spending went to administration in 2020: 2% in traditional Medicare, 12% in private insurance, where the figure includes profit.',
      sources: [CBO_2021],
      glow: 'glow-violet glow-bl',
    },
    {
      title: 'Who keeps the savings',
      lead: 'Most people who buy on the marketplace get a federal subsidy tied to a benchmark premium.',
      points: [
        {
          label: 'The federal budget',
          text: 'A cheaper public option lowers that benchmark, so much of the saving goes to the federal budget.',
        },
        {
          label: 'People with private insurance',
          text: 'And subsidized people who stay with a private insurer can end up paying more.',
        },
        {
          label: 'Getting it back',
          text: 'A state needs a federal waiver to get that money back. The waiver is section 1332 of the Affordable Care Act, which Senator Ron Wyden of Oregon wrote.',
        },
      ],
      figure: '$307 million',
      why: 'is what the federal government passed back to Colorado for 2026 under its waiver, for the Colorado Option and a state fund that covers insurers\' largest claims, together.',
      sources: [
        CBO_2021,
        {
          label: 'CMS letter to Colorado, 2026',
          href: 'https://www.cms.gov/files/document/1332-co-2026-ptf-letter.pdf',
        },
        {
          label: 'Senator Wyden, on section 1332',
          href: 'https://www.finance.senate.gov/ranking-members-news/wyden-statement-on-1332-waiver-rule-from-hhs',
        },
      ],
      glow: 'glow-left',
    },
  ];

  readonly states: StateResult[] = [
    {
      state: 'Washington',
      plan: 'Cascade Select, since 2021',
      facts: [
        {
          label: 'Who can buy it',
          text: 'Any resident buying their own coverage, whatever their immigration status (under a federal waiver since 2024). Sold only on the state marketplace, Washington Healthplanfinder.',
        },
        {
          label: 'Who runs it',
          text: "Private insurers chosen by the state's Health Care Authority. The state does not pay claims.",
        },
        {
          label: "Medicare's role",
          text: 'A ceiling on prices. Insurers selling it may pay doctors and hospitals no more than 160% of what Medicare would, on average. The first bill said 100%.',
        },
        {
          label: 'Help paying',
          text: 'Federal subsidies apply as for anything sold on the marketplace. The state adds its own for households under 250% of the poverty line.',
        },
      ],
      results: [
        'Under 2,000 members in its first year, in 19 of 39 counties.',
        "In 2023 its average premiums were lower than the rest of the marketplace's for the first time.",
        'About 40% of the marketplace in 2026, sold in 38 of 39 counties.',
      ],
      lesson: 'A price cap was not enough on its own. Hospitals also had to take the public option.',
      sources: [
        {
          label: 'Washington Healthplanfinder',
          href: 'https://www.wahealthplanfinder.org/us/en/my-account/savings-options/cascade-care-savings.html',
        },
        { label: 'CMS waiver fact sheet', href: 'https://www.cms.gov/files/document/1332-wa-fact-sheet.pdf' },
        {
          label: 'Health Care Authority',
          href: 'https://www.hca.wa.gov/about-hca/programs-and-initiatives/cascade-select-public-option',
        },
        { label: 'State law', href: 'https://app.leg.wa.gov/rcw/default.aspx?cite=41.05.410' },
        {
          label: 'Milbank, 2020',
          href: 'https://www.milbank.org/quarterly/articles/redefining-the-public-option-lessons-from-washington-state-and-new-mexico/',
        },
        {
          label: 'Georgetown CHIR, 2021',
          href: 'https://chir.georgetown.edu/fixer-upper-washington-state-enacts-legislation-boost-public-option/',
        },
        {
          label: 'Cost board, 2023',
          href: 'https://app.leg.wa.gov/ReportsToTheLegislature/Home/GetPDF?fileName=HCCTB+Cascade+Select+Public+Option+Report_cc9df888-ee2a-4d92-9dfd-6030a5f2b9ea.pdf',
        },
        {
          label: 'Stateline, 2026',
          href: 'https://stateline.org/2026/03/02/states-try-public-option-obamacare-plans-to-reduce-coverage-costs/',
        },
        {
          label: 'Insurance Commissioner, 2026',
          href: 'https://www.insurance.wa.gov/sites/default/files/2025-12/2026-individual-market-health-plan-report.pdf',
        },
      ],
      glow: 'glow-teal glow-tl',
    },
    {
      state: 'Colorado',
      plan: 'Colorado Option, since 2023',
      facts: [
        {
          label: 'Who can buy it',
          text: 'Anyone buying their own coverage, and employers with fewer than 50 workers, on the state marketplace or off it, whatever their immigration status.',
        },
        {
          label: 'Who runs it',
          text: 'Private insurers. Every insurer in those markets must offer it, with one standard set of benefits. The Division of Insurance enforces the price targets.',
        },
        {
          label: "Medicare's role",
          text: 'A floor under prices. If an insurer misses its target, the state can hold a hearing and set what it pays hospitals, but no lower than 155% of Medicare, and more for some hospitals.',
        },
        {
          label: 'The price rule',
          text: "Premiums 15% below the insurer's own 2021 level by 2025, after medical inflation. Since 2026, increases held to medical inflation.",
        },
        {
          label: 'Help paying',
          text: 'Federal subsidies work the same as for anything else on the marketplace.',
        },
      ],
      results: [
        'Through 2026 every rate hearing was called off, because insurers and hospitals settled on lower rates first.',
        '47% of marketplace sign-ups in 2025, up from 13% in 2023.',
        "The state's evaluator estimated bronze members paid $33 a month less than similar people with other insurance.",
      ],
      lesson:
        'Targets backed by the power to set rates moved prices, mostly by negotiation. How much is still argued.',
      sources: [
        { label: 'Division of Insurance', href: 'https://doi.colorado.gov/colorado-option' },
        {
          label: '2026 standard benefits',
          href: 'https://doi.colorado.gov/sites/doi/files/documents/2026%20Colorado%20Option%20Standard%20Plans_0.pdf',
        },
        {
          label: 'Mathematica, 2026',
          href: 'https://doi.colorado.gov/sites/doi/files/documents/CO-Option-10-16-1304-Report.pdf',
        },
        {
          label: 'Brown University, 2025',
          href: 'https://cahpr.sph.brown.edu/sites/default/files/documents/Policy%20Briefs/2025/Policy%20Brief_%20Colorado%20Option%20Prices.pdf',
        },
      ],
      glow: 'glow-blue glow-br',
    },
    {
      state: 'Nevada',
      plan: 'Battle Born State Plans, since 2026',
      facts: [
        {
          label: 'Who can buy it',
          text: 'Anyone who can buy on the marketplace, at any income. Sold only through the state marketplace, Nevada Health Link.',
        },
        {
          label: 'Who runs it',
          text: 'Private insurers under contract with the state. Insurers that run Medicaid coverage must bid to offer the public option to keep that business. The law lets the state run the public option itself "if necessary." It has not.',
        },
        {
          label: "Medicare's role",
          text: 'A floor under prices. Insurers selling it must pay doctors and hospitals rates comparable to or better than Medicare\'s.',
        },
        {
          label: 'The price rule',
          text: "The law's default is premiums 5% below a benchmark, and it lets the state adjust that. For 2026, the first year, the state requires at least 3% below, and 15% by the fourth once a state fund that covers insurers' largest claims is counted.",
        },
        {
          label: 'Help paying',
          text: 'Federal subsidies apply. The federal government passed $28.9 million back to Nevada for 2026 under its waiver.',
        },
      ],
      results: [
        '3 of 8 marketplace insurers offered one in the first year.',
        '10,762 people had enrolled by mid-January 2026. The state had projected about 35,000.',
        'Challengers announced an appeal to the state Supreme Court in December 2025.',
      ],
      lesson: 'Too early to judge.',
      sources: [
        { label: 'Nevada Health Link', href: 'https://www.nevadahealthlink.com/bbsp/' },
        { label: 'State law', href: 'https://www.leg.state.nv.us/nrs/NRS-695K.html' },
        {
          label: 'CMS waiver fact sheet',
          href: 'https://www.cms.gov/files/document/nevada-section-1332-waiver-fact-sheet.pdf',
        },
        {
          label: 'CMS letter to Nevada, 2026',
          href: 'https://www.cms.gov/files/document/1332-nv-2026-ptf-letter.pdf',
        },
        {
          label: 'KFF Health News, 2026',
          href: 'https://www.npr.org/2026/02/18/nx-s1-5717181/nevada-public-option-health-plan-aca',
        },
        {
          label: 'National Taxpayers Union',
          href: 'https://www.ntu.org/publications/detail/ntu-state-sen-titus-file-appeal-in-nevada-health-care-case',
        },
      ],
      glow: 'glow-amber glow-bl',
    },
  ];
}
