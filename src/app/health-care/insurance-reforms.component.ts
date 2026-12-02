import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuillquestShellComponent } from '../quillquest/quillquest-shell.component';

/** What a change mostly does. Drives the colored tag on each card. */
type Effect = 'saves' | 'harm' | 'costs';

interface Reform {
  title: string;
  what: string;
  /** The figure that makes the case, then the sentence it sits in. */
  figure: string;
  why: string;
  source: { label: string; href: string };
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
 * Marcus's eight insurance reforms, in order of size. An opinion page and a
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
  readonly updated = 'December 1, 2026';
  readonly effectLabel = EFFECT_LABEL;

  readonly reforms: Reform[] = [
    {
      title: 'Cap what hospitals can charge',
      what:
        'No hospital may charge any payer more than a set multiple of what Medicare pays. ' +
        'Oregon already does this for its public employees, at 200%. Do it for everyone.',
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
      why: 'of 52.8 million Medicare Advantage requests were denied in 2024. The federal deadline rule that took effect in 2026 does not cover employer plans.',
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
      why: 'of appealed Medicare Advantage denials were overturned in full or in part in 2024. Only 11.5% were appealed at all.',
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
      why: 'is the estimated rise in premiums for the 14 chronic-care items the IRS already allows. A longer list would cost more.',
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
        'premiums to go to care. Apply the cap to employer plans that pay their own claims, ' +
        'which it skips today.',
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
      title: 'No paying yourself and calling it care',
      what:
        'When an insurer pays a clinic, pharmacy manager or doctor group it owns more than ' +
        'the market rate, the extra counts as profit under that cap, not as care.',
      figure: '17%',
      why: 'more is what UnitedHealthcare pays practices its parent company owns than other practices in the same region, in one study. The company disputes it.',
      source: {
        label: 'Brown University, on its 2025 study',
        href: 'https://sph.brown.edu/news/2025-11-10/unitedhealthcare-optum-payments',
      },
      effect: 'saves',
      who: 'Congress',
      glow: 'glow-blue glow-br',
    },
  ];
}
