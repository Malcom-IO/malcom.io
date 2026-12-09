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

interface Reform {
  title: string;
  what: string;
  /** The figure that makes the case, then the sentence it sits in. */
  figure: string;
  why: string;
  source: Source;
  /** Further sources, after the main one. */
  more?: Source[];
  /** Whose bill or idea this is, when it is not Marcus's own. */
  credit?: string;
  /** Who the rule does not apply to, and on what conditions. */
  exception?: string;
  exceptionSources?: Source[];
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
 * correct it. Keep each card to a rule, one figure and one link.
 */
@Component({
  selector: 'app-insurance-reforms',
  imports: [RouterLink, QuillquestShellComponent],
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
      what:
        'No hospital may charge any payer more than a set multiple of what Medicare pays. ' +
        'Oregon already does this for its public employees, at 200% in network and 185% ' +
        'out of network. Do it for everyone.',
      figure: '$107.5M',
      why: "saved in the first 27 months of Oregon's cap, about 4% of plan spending. Small rural hospitals are exempt, and a later study found hospital finances stable.",
      source: {
        label: 'Milbank, on the Oregon cap',
        href: 'https://milbank.org/publications/how-payment-caps-can-reduce-hospital-prices-and-spending-lessons-from-the-oregon-state-employee-plan',
      },
      effect: 'saves',
      who: 'A state can do this',
      glow: 'glow-left',
    },
    {
      title: 'Doctors define standard care, not insurers',
      what:
        "Whether treatment is medically necessary is judged by independent specialty-society " +
        "guidelines, not the insurer's own criteria. Disputes go to outside review, and the " +
        'result is binding.',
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
      what:
        'Every plan answers within 72 hours, counted from the first request, or the request ' +
        'is approved. Doctors who are almost always approved skip the step automatically.',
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
      what:
        'Every insurer reports how often it denies claims and how often it loses on appeal. ' +
        'When a denial is overturned, it pays the appeal costs with interest and reviews ' +
        'every similar denial again. High overturn rates bring fines.',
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
      what:
        'Medical claims already travel in one national format. Each insurer then adds its own ' +
        'requirements on top. Ban the add-ons and publish coverage rules where software can ' +
        'read them.',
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
      what:
        'Primary care visits, generic drugs and care for chronic conditions cost little or ' +
        'nothing up front, so people do not put off care they need. Tax rules block most ' +
        'of this today for plans paired with a health savings account.',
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
      what:
        'Either require nonprofit status, or require more than the current 80 to 85% of ' +
        'premiums to go to care. That rule limits administration and profit together, not ' +
        'profit alone. Apply it to employer plans that pay their own claims, which it ' +
        'skips today.',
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
      what:
        'A company could not own or manage both an insurer or pharmacy benefit manager and ' +
        'the clinics, doctor groups or pharmacies that bill it. A pharmacy benefit manager ' +
        'is the company that runs a plan\u2019s drug coverage. It would choose which to keep ' +
        'and sell the other. ' +
        'Until that passes, a smaller step: when an insurer pays a business it owns more ' +
        'than the market rate, the extra counts as profit under the cap in change 7.',
      credit:
        'The ownership rule is two bills from Senators Elizabeth Warren and Josh Hawley: ' +
        'the Break Up Big Medicine Act and, for pharmacies, the Patients Before Monopolies ' +
        'Act with Representatives Diana Harshbarger and Jake Auchincloss. Wendell Potter ' +
        'and Mark Cuban made the case for it on The Weekly Show.',
      exception:
        'True nonprofits get a pass. This is the Kaiser Permanente model: a nonprofit health ' +
        'plan and nonprofit hospitals, working with medical groups owned by their own ' +
        'doctors. A system could keep its plan and its doctors together if it meets four ' +
        'conditions. The plan and hospitals are nonprofit, with no shareholders. The ' +
        'doctors are employed by the system or own their group themselves, with no outside ' +
        'investors. It publishes what it pays its own doctors and hospitals. And the ' +
        'profit cap in change 7 still applies. The bill in Congress has no such exception.',
      exceptionSources: [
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
        { label: 'The Weekly Show, at 11 minutes', href: EPISODE + '&t=670s' },
      ],
      effect: 'saves',
      who: 'Congress',
      glow: 'glow-blue glow-br',
    },
    {
      title: 'Pay drug benefit managers a flat fee',
      what:
        'A pharmacy benefit manager paid a share of a drug\u2019s list price earns more when ' +
        'the list price is higher. A rebate is a discount the drug maker pays back after ' +
        'the sale. A 2026 law ends that in Medicare drug plans from 2028 ' +
        'and requires that private employer plans receive the full rebate. Apply the flat ' +
        'fee to every plan, and have the rebate lower what the patient pays at the ' +
        'counter. That last part would raise premiums somewhat: rebates hold them down ' +
        'today.',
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
      what:
        'An employer or a city should be able to read what it pays, show it to anyone, and ' +
        'compare. Federal law already bars clauses that stop a plan from sharing provider ' +
        'prices and claims data. Enforce that, and go further: no blacked-out pages, real ' +
        'prices posted instead of estimates, and audits a plan can actually run.',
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
}
