import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuillquestShellComponent } from '../quillquest/quillquest-shell.component';

/** What a change mostly does. Drives the colored tag on each card. */
type Effect = 'saves' | 'harm' | 'costs';

interface Source {
  label: string;
  href: string;
}

/** The Weekly Show with Jon Stewart, December 2, 2026: Mark Cuban and Wendell Potter. */
const EPISODE = 'https://www.youtube.com/watch?v=U8VpE4A6E0w';

interface Point {
  label: string;
  text: string;
}

/** One objection, as short points. */
interface Doubt {
  title: string;
  points: string[];
  sources: Source[];
}

/** Who a rule does not apply to: the model, the conditions as a numbered list, and a closing note. */
interface Exception {
  intro: string;
  conditionsLead: string;
  conditions: string[];
  note: string;
  sources: Source[];
}

/** A small bar chart: each bar is its value as a share of the longest. */
interface Bars {
  caption: string;
  rows: { label: string; value: string; percent: number; tone: 'good' | 'warn' | 'plain' }[];
}

interface Reform {
  title: string;
  bars?: Bars;
  /** One sentence, then the details as short labeled points. */
  lead: string;
  points: Point[];
  /** The figure that makes the case, then the sentence it sits in. */
  figure: string;
  why: string;
  source: Source;
  /** Further sources, after the main one. */
  more?: Source[];
  /** Whose bill or idea this is, when it is not Marcus's own. */
  credit?: string;
  /** Who the rule does not apply to, and on what conditions. */
  exception?: Exception;
  effect: Effect;
  /** Who would have to pass it. */
  who: string;
  /** Glow classes, varied card to card. */
  glow: string;
}

const EFFECT_LABEL: Record<Effect, string> = {
  saves: 'Lowers spending',
  harm: 'Less delay and denial',
  costs: 'Adds a little to premiums',
};

/**
 * Marcus's ten insurance reforms, in order of size. Changes 8 to 10 draw on a
 * Weekly Show episode and on bills in Congress, and each says so on its card. An opinion page and a
 * working draft: every figure carries its source, and the page asks readers to
 * correct it. Keep each card to a one-sentence rule, a few short labeled points, one figure and one link.
 */
@Component({
  selector: 'app-insurance-reforms',
  imports: [NgTemplateOutlet, RouterLink, QuillquestShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './health-care.scss',
  templateUrl: './insurance-reforms.component.html',
})
export class InsuranceReformsComponent {
  readonly updated = 'December 9, 2026';
  readonly episode = EPISODE;
  readonly effectLabel = EFFECT_LABEL;

  readonly reforms: Reform[] = [
    {
      title: 'Cap what hospitals can charge',
      // Bar lengths are shares of 250%.
      bars: {
        caption: 'What a hospital is paid, as a share of Medicare',
        rows: [
          { label: 'Medicare', value: '100%', percent: 40, tone: 'plain' },
          { label: 'A cap at 200%', value: '200%', percent: 80, tone: 'good' },
          { label: 'Private plans today', value: 'About 250%', percent: 100, tone: 'warn' },
        ],
      },
      lead: 'No hospital may charge any payer more than a set multiple of what Medicare pays.',
      points: [
        {
          label: 'A ceiling, not a price list',
          text: 'Hospitals and insurers still negotiate. They cannot go above the cap.',
        },
        {
          label: 'Why it reaches every plan',
          text: 'The rule is on what a hospital may charge, not on what a plan must pay. That is how it can cover the employer plans that state insurance law cannot reach.',
        },
        {
          label: 'The legal footing',
          text: 'That reading rests on Supreme Court rulings and is untested for a cap this broad.',
        },
        {
          label: 'Who has started',
          text: 'Maryland has set hospital rates since 1974, and for every payer, Medicare included, since 1977. Medicare’s part starts moving to the federal government in 2028. Vermont passed a cap in 2025 that applies whichever private plan is paying, with the cap level not yet set and a start planned for hospital budget year 2028.',
        },
        {
          label: 'What I would do',
          text: 'One national cap. Until Congress acts, any state can pass its own.',
        },
      ],
      figure: '$61.9B to $236.6B',
      why: 'a year is what RAND estimated the country would save on hospital care if every private plan paid between 150% and 100% of Medicare. That is 1.7% to 6.5% of national health spending. A higher cap saves less: the best-studied one so far, Oregon’s 200% cap for its public employees, saved about 4% of plan spending in its first 27 months, with small rural hospitals exempt, and a later study found hospital finances stable.',
      source: {
        label: 'RAND, 2021',
        href: 'https://www.rand.org/pubs/research_reports/RRA805-1.html',
      },
      more: [
        {
          label: 'Milbank, on the Oregon cap',
          href: 'https://milbank.org/publications/how-payment-caps-can-reduce-hospital-prices-and-spending-lessons-from-the-oregon-state-employee-plan',
        },
        {
          label: 'Milbank, on rate setting and caps, 2026',
          href: 'https://www.milbank.org/wp-content/uploads/2026/11/CW-Rate-Settings_11.12_final.pdf',
        },
        {
          label: 'State health policy academy, on the federal law question',
          href: 'https://nashp.org/qa-on-nashps-model-act-to-limit-out-of-network-provider-rates/',
        },
        {
          label: 'Maryland rate commission',
          href: 'https://hscrc.maryland.gov/Pages/About-Us.aspx',
        },
        {
          label: 'Maryland, on the 2028 change',
          href: 'https://hscrc.maryland.gov/Documents/AHEAD/AHEAD%20Regulatory%20Working%20Group%e2%80%93Progress%20Report%20%28June%202026%29%20FINAL.pdf',
        },
        {
          label: 'Vermont board, 2026 update',
          href: 'https://legislature.vermont.gov/Documents/2026/Workgroups/House%20Health%20Care/Reports%20and%20Resources/W~Green%20Mountain%20Care%20Board~Act%2068%20Update~2-17-2026.pdf',
        },
      ],
      effect: 'saves',
      who: 'Congress, or state by state',
      glow: 'glow-left',
    },
    {
      title: 'Doctors define standard care, not insurers',
      lead: "Whether treatment is medically necessary is judged by independent specialty-society guidelines, not the insurer's own criteria.",
      points: [
        {
          label: 'Disputes',
          text: 'Disputes go to outside review, and the result is binding.',
        },
      ],
      figure: 'California',
      why: 'requires this already, but only for mental health and addiction care.',
      source: {
        label: 'California Health and Safety Code',
        href: 'https://california.public.law/codes/health_and_safety_code_section_1374.721',
      },
      effect: 'harm',
      who: 'Congress, for employer plans',
      glow: 'glow-blue glow-tl',
    },
    {
      title: 'Make prior approval fast and rare',
      lead: 'Every plan answers within 72 hours, or the request is approved.',
      points: [
        {
          label: 'The clock',
          text: 'The 72 hours are counted from the first request.',
        },
        {
          label: 'Fewer requests',
          text: 'Doctors who are almost always approved skip the step automatically.',
        },
      ],
      figure: '7.7%',
      why: 'of 52.8 million Medicare Advantage requests were denied in 2024. The federal deadline rule that took effect in 2026 does not cover employer plans, federal marketplace plans, or drugs.',
      source: {
        label: 'KFF, Medicare Advantage 2024',
        href: 'https://www.kff.org/medicare/medicare-advantage-insurers-made-nearly-53-million-prior-authorization-determinations-in-2024/',
      },
      effect: 'harm',
      who: 'Congress, for employer plans',
      glow: 'glow-teal glow-br',
    },
    {
      title: 'Publish denial rates, and penalize the pattern',
      lead: 'Every insurer reports how often it denies claims and how often it loses on appeal.',
      points: [
        {
          label: 'An overturned denial',
          text: 'When a denial is overturned, the insurer pays the appeal costs with interest and reviews every similar denial again.',
        },
        {
          label: 'The pattern',
          text: 'High overturn rates bring fines.',
        },
      ],
      figure: '81%',
      why: 'of appealed Medicare Advantage prior approval denials were overturned in full or in part in 2024. Only 11.5% of those denials were appealed, so this is not a rate for all denials.',
      source: {
        label: 'KFF, Medicare Advantage 2024',
        href: 'https://www.kff.org/medicare/medicare-advantage-insurers-made-nearly-53-million-prior-authorization-determinations-in-2024/',
      },
      effect: 'harm',
      who: 'Congress, for employer plans',
      glow: 'glow-rose',
    },
    {
      title: 'One rulebook, not just one format',
      lead: 'Medical claims already travel in one national format.',
      points: [
        {
          label: 'The problem',
          text: 'Each insurer then adds its own requirements on top.',
        },
        {
          label: 'The rule',
          text: 'Ban the add-ons and publish coverage rules where software can read them.',
        },
      ],
      figure: '40%',
      why: 'of medical prior approvals were fully electronic in the 2025 industry index.',
      source: {
        label: 'CAQH Index, 2025',
        href: 'https://index.caqh.org/hubfs/Index/CAQH_IndexReport_2025_Executive%20Report_v6.pdf',
      },
      effect: 'harm',
      who: 'A federal agency',
      glow: 'glow-teal glow-bl',
    },
    {
      title: 'Routine care before the deductible',
      lead: 'Primary care visits, generic drugs and care for chronic conditions cost little or nothing up front.',
      points: [
        {
          label: 'Why',
          text: 'So people do not put off care they need.',
        },
        {
          label: 'What blocks it',
          text: 'Tax rules block most of this today for plans paired with a health savings account.',
        },
      ],
      figure: '0 to 1.5%',
      why: 'is the estimated rise in premiums for the 14 chronic-care items the IRS allowed in 2019. The IRS has added a few since. A longer list would cost more.',
      source: {
        label: 'EBRI, 2022',
        href: 'https://www.ebri.org/docs/default-source/ebri-issue-brief/ebri_ib_558_prededuct-19may22.pdf',
      },
      effect: 'costs',
      who: 'Congress',
      glow: 'glow-amber',
    },
    {
      title: 'Make insurers nonprofit, or tighten the profit cap',
      lead: 'Either require nonprofit status, or require more than the current 80 to 85% of premiums to go to care.',
      points: [
        {
          label: 'What it limits',
          text: 'That rule limits administration and profit together, not profit alone.',
        },
        {
          label: 'Who it skips',
          text: 'Apply it to employer plans that pay their own claims, which it skips today.',
        },
      ],
      figure: '5.8%',
      why: "of all health spending in 2024, $306 billion, went to private insurers' administration, taxes and profit.",
      source: {
        label: 'AMA, from federal spending data',
        href: 'https://www.ama-assn.org/system/files/prp-national-health-expenditures-increased-healthcare-utilization.pdf',
      },
      effect: 'saves',
      who: 'Congress',
      glow: 'glow-violet glow-tl',
    },
    {
      title: 'Insurers cannot own the doctors and pharmacies they pay',
      lead: 'A company could not own or manage both an insurer or pharmacy benefit manager and the clinics, doctor groups or pharmacies that bill it.',
      points: [
        {
          label: 'Pharmacy benefit manager',
          text: 'The company that runs a plan\u2019s drug coverage.',
        },
        {
          label: 'What happens',
          text: 'The owner would choose which to keep and sell the other.',
        },
        {
          label: 'Until that passes',
          text: 'A smaller step: when an insurer pays a business it owns more than the market rate, the extra counts as profit under the cap in change 7.',
        },
      ],
      credit:
        'The ownership rule is two bills from Senators Elizabeth Warren and Josh Hawley: ' +
        'the Break Up Big Medicine Act and, for pharmacies, the Patients Before Monopolies ' +
        'Act with Representatives Diana Harshbarger and Jake Auchincloss. Wendell Potter ' +
        'and Mark Cuban made the case for it on The Weekly Show.',
      exception: {
        intro:
          'True nonprofits get a pass. This is the Kaiser Permanente model: a nonprofit health ' +
          'plan and nonprofit hospitals, working with medical groups owned by their own doctors.',
        conditionsLead:
          'A system could keep its plan and its doctors together if it meets four conditions.',
        conditions: [
          'The plan and hospitals are nonprofit, with no shareholders.',
          'The doctors are employed by the system or own their group themselves, with no outside investors.',
          'It publishes what it pays its own doctors and hospitals.',
          'The profit cap in change 7 still applies.',
        ],
        note: 'This exception is mine. The bill in Congress has no such exception.',
        sources: [
          {
            label: 'Permanente Medicine, on the model',
            href: 'https://permanente.org/about-us/',
          },
          {
            label: 'Kaiser Permanente, fast facts',
            href: 'https://about.kaiserpermanente.org/who-we-are/fast-facts',
          },
          {
            label: 'Jones Day, on the bill\u2019s reach',
            href: 'https://www.jonesday.com/en/insights/2026/02/caught-in-the-crossfire-bigmedicine-breakup-bill-imperils-longestablished-integrated-health-systems',
          },
        ],
      },
      figure: '17%',
      why: 'more is what UnitedHealthcare paid practices its parent company owns than other practices, in a 2025 study by Daniel Arnold and Brent Fulton. The sample was small and the company disputes it. UnitedHealth Group\u2019s businesses billed each other $168 billion in 2025.',
      source: {
        label: 'Brown University, on the study',
        href: 'https://sph.brown.edu/news/2025-11-10/unitedhealthcare-optum-payments',
      },
      more: [
        {
          label: 'UnitedHealth annual report, 2025',
          href: 'https://www.unitedhealthgroup.com/content/dam/UHG/PDF/investors/2025/UNH-Q4-2025-Form-10-K.pdf',
        },
        {
          label: 'Break Up Big Medicine Act',
          href: 'https://www.govinfo.gov/content/pkg/BILLS-119s3822is/html/BILLS-119s3822is.htm',
        },
        {
          label: 'Patients Before Monopolies Act',
          href: 'https://www.govinfo.gov/content/pkg/BILLS-119s4509is/html/BILLS-119s4509is.htm',
        },
        { label: 'The Weekly Show, Cuban at 11 minutes', href: EPISODE + '&t=670s' },
        { label: 'The Weekly Show, Potter at 12 minutes', href: EPISODE + '&t=733s' },
      ],
      effect: 'saves',
      who: 'Congress',
      glow: 'glow-blue glow-br',
    },
    {
      title: 'Pay drug benefit managers a flat fee',
      lead: 'A pharmacy benefit manager paid a share of a drug\u2019s list price earns more when the list price is higher.',
      points: [
        {
          label: 'A rebate',
          text: 'A discount the drug maker pays back after the sale.',
        },
        {
          label: 'Already law',
          text: 'A 2026 law ends pay by share of list price in Medicare drug plans from 2028 and requires that private employer plans receive the full rebate.',
        },
        {
          label: 'What I would do',
          text: 'Apply the flat fee to every plan, and have the rebate lower what the patient pays at the counter.',
        },
        {
          label: 'The cost',
          text: 'That last part would raise premiums somewhat: rebates hold them down today.',
        },
      ],
      credit:
        'Congress did the Medicare and employer plan parts. Mark Cuban made the point about patients on The ' +
        'Weekly Show: a rebate collected while you are still paying your deductible goes ' +
        'to your employer, not to you.',
      figure: '80%',
      why: 'of prescription claims in 2025 went through three benefit managers: CVS Caremark, Express Scripts and Optum Rx. Each is owned by a company that also owns an insurer, which is why change 8 comes first.',
      source: {
        label: 'Drug Channels, on the largest benefit managers',
        href: 'https://www.drugchannels.net/2026/03/the-top-pharmacy-benefit-managers-of.html',
      },
      more: [
        {
          label: 'KFF, on the 2026 law',
          href: 'https://www.kff.org/medicare/issue-brief/what-to-know-about-pharmacy-benefit-managers-pbms-and-federal-efforts-at-regulation/',
        },
        {
          label: 'Budget office on rebates, via Fierce Healthcare',
          href: 'https://fiercehealthcare.com/payer/cbo-hhs-rebate-rule-would-boost-federal-spending-by-177b-lead-to-higher-part-d-premiums',
        },
        { label: 'The Weekly Show, at 1 hour 9 minutes', href: EPISODE + '&t=4150s' },
      ],
      effect: 'saves',
      who: 'Congress',
      glow: 'glow-rose glow-tl',
    },
    {
      title: 'Open the contracts',
      lead: 'An employer or a city should be able to read what it pays, show it to anyone, and compare.',
      points: [
        {
          label: 'Already law',
          text: 'Federal law already bars clauses that stop a plan from sharing provider prices and claims data.',
        },
        {
          label: 'What I would do',
          text: 'Enforce that, and go further: no blacked-out pages, real prices posted instead of estimates, and audits a plan can actually run.',
        },
      ],
      credit:
        'This one is Mark Cuban\u2019s. He requests public contracts under open records laws. ' +
        'The Patients Deserve Price Tags Act, from Senators Roger Marshall and John ' +
        'Hickenlooper, would require actual prices. A Senate committee approved it 21 to 1 ' +
        'in July 2026.',
      figure: 'More than 1,300 pages',
      why: 'is the length of the City of Dallas\u2019s contract with its benefit manager, Mark Cuban said. He says such contracts promise in one section to pass along all rebates, and in another let the company decide what counts as a rebate.',
      source: { label: 'The Weekly Show, at 17 minutes', href: EPISODE + '&t=1040s' },
      more: [
        {
          label: 'Medicare agency, on the gag clause ban',
          href: 'https://www.cms.gov/marketplace/about/oversight/other-insurance-protections/gag-clause-prohibition-compliance-attestation',
        },
        {
          label: 'Price Tags Act status',
          href: 'https://www.hfma.org/price-transparency/healthcare-price-transparency-legislation-2/',
        },
      ],
      effect: 'saves',
      who: 'Congress',
      glow: 'glow-teal glow-left',
    },
  ];

  /**
   * Who pays for the sickest: AHRQ's 2022 spending shares. Bar lengths are shares of 49.7%.
   * The 1% are inside the 5%, and the label says so.
   */
  readonly tailBars: Bars = {
    caption: 'Share of all health spending, 2022',
    rows: [
      { label: 'The costliest 5% of people', value: '49.7%', percent: 100, tone: 'warn' },
      { label: 'The costliest 1%, counted within the 5%', value: '21.7%', percent: 44, tone: 'warn' },
      { label: 'The least costly 50%', value: '2.8%', percent: 6, tone: 'plain' },
    ],
  };

  /** State reinsurance programs, 2023, from the federal data brief. Bar lengths are shares of 38.79%. */
  readonly reinsuranceBars: Bars = {
    caption: 'How much lower the benchmark premium was with a state program, 2023',
    rows: [
      { label: 'Pennsylvania, the smallest cut', value: '4.34%', percent: 11, tone: 'plain' },
      { label: 'Average of 17 states', value: '15.22%', percent: 39, tone: 'good' },
      { label: 'Maryland', value: '32.56%', percent: 84, tone: 'plain' },
      { label: 'Alaska, the largest cut', value: '38.79%', percent: 100, tone: 'plain' },
    ],
  };

  /** The case against changes 8 to 10. */
  readonly doubts: Doubt[] = [
    {
      title: 'Nonprofit is not the same as cheap',
      points: [
        'Change 8 exempts true nonprofits like Kaiser Permanente.',
        'But a nonprofit hospital system with its own health plan can still be the only choice in a region and price like it.',
        'The four conditions are my first attempt at telling the two apart, and they need work.',
        "Hospital prices are change 1's job.",
      ],
      sources: [],
    },
    {
      title: 'Owning the benefit manager may not raise drug costs',
      points: [
        'A May 2026 inspector general report found that Medicare drug plans tied to a benefit manager had similar net costs for the drugs it studied.',
        'Their members had lower premiums and much higher costs at the counter.',
      ],
      sources: [
        {
          label: 'Inspector general, 2026',
          href: 'https://oig.hhs.gov/documents/evaluation/11668/OEI-BL-24-00240_highlights.pdf',
        },
      ],
    },
    {
      title: 'Benefit managers do a real job',
      points: [
        'Someone has to process drug claims and bargain with drug makers.',
        'In a 2022 working paper the economist Casey Mulligan estimated their value at $145 billion a year or more beyond what they cost.',
        'I am not arguing to abolish them, only to change who owns them and how they are paid.',
      ],
      sources: [{ label: 'Mulligan, 2022', href: 'https://www.nber.org/papers/w30231' }],
    },
    {
      title: 'Some of this already happened, and the rest is stalled',
      points: [
        'In 2026 Express Scripts and Caremark settled a Federal Trade Commission case over insulin prices.',
        'As of December 2026 I have found no hearing on either ownership bill.',
        'Both bills expire when this Congress ends in January 2027.',
      ],
      sources: [
        {
          label: 'FTC, February 2026',
          href: 'https://www.ftc.gov/news-events/news/press-releases/2026/02/ftc-secures-landmark-settlement-express-scripts-lower-drug-costs-american-patients',
        },
        {
          label: 'FTC, July 2026',
          href: 'https://www.ftc.gov/news-events/news/press-releases/2026/07/ftc-secures-major-settlement-caremark-resolving-antitrust-case-against-second-drug-middleman',
        },
      ],
    },
  ];
}
