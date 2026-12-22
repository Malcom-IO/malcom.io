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

/** One objection or open question, as short points. */
interface Doubt {
  title: string;
  points: string[];
  sources: Source[];
}

/** One bar in a small chart: the label, the printed value and its share of the longest bar. */
interface Bar {
  label: string;
  value: string;
  percent: number;
  tone: 'good' | 'warn' | 'plain';
}

interface PriceRow {
  item: string;
  /** What the hospital price is for, when it is narrower than the item. */
  detail: string;
  practice: string;
  insurer: string;
  medicare: string;
}

/** One bill or law set beside this page's proposal. No href marks this page's own row. */
interface Comparison {
  name: string;
  /** Who wrote it, and when. */
  from: string;
  href?: string;
  pays: string;
  reaches: string;
  premium: string;
  orders: string;
  feeLimit: string;
}

interface Part {
  title: string;
  /** One sentence, then the details as short labeled points. */
  lead: string;
  points: Point[];
  /** Whose idea, law or finding this builds on, when there is one. */
  credit?: string;
  /** A few prices side by side, with the caveats that go with them. */
  prices?: { bars: Bar[]; rows: PriceRow[]; notes: Point[]; sources: Source[] };
  /** The figure that shows what rides on it, then the sentence it sits in. */
  figure: string;
  why: string;
  sources: Source[];
  /** Glow classes, varied card to card. */
  glow: string;
}

const EPISODE = 'https://www.youtube.com/watch?v=U8VpE4A6E0w';
const MILLIMAN: Source = {
  label: 'Milliman for the Society of Actuaries, 2020',
  href: 'https://www.soa.org/globalassets/assets/files/resources/research-report/2020/direct-primary-care-eval-model.pdf',
};
const HINT: Source = {
  label: 'Hint Health, 2026',
  href: 'https://get.hint.com/hubfs/2026%20Hint%20Health%20DPC%20Trends%20Report.pdf',
};
const AAFP: Source = {
  label: 'American Academy of Family Physicians, 2026',
  href: 'https://www.aafp.org/assets/image/upload/v1792512986/pdf_dpc26_data_brief.pdf',
};
const IRS: Source = { label: 'IRS Notice 2026-5', href: 'https://www.irs.gov/pub/irs-drop/n-26-05.pdf' };
const MEPS: Source = {
  label: 'Federal spending survey, 2022',
  href: 'https://meps.ahrq.gov/data_files/publications/st560/stat560.shtml',
};
const NHE: Source = {
  label: 'National health spending accounts',
  href: 'https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/historical',
};
const OPT_OUT: Source = {
  label: 'Medicare, on doctors who opt out',
  href: 'https://www.cms.gov/medicare/provider-enrollment-and-certification/manage-your-enrollment',
};
const MEDICARE_FEES: Source = {
  label: 'Medicare, on membership fees',
  href: 'https://www.medicare.gov/coverage/concierge-care',
};

/**
 * Marcus's case that direct primary care should be a big part of the fix, and
 * how insurance should make room for it, in seven changes. The money always goes from the
 * patient to the practice; insurance never pays the practice. An opinion page and
 * a working draft: each card credits what it builds on, each figure carries its
 * source, and the case against is on the page.
 */
@Component({
  selector: 'app-direct-primary-care',
  imports: [RouterLink, QuillquestShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './health-care.scss',
  templateUrl: './direct-primary-care.component.html',
})
export class DirectPrimaryCareComponent {
  readonly updated = 'December 21, 2026';
  readonly milliman = MILLIMAN;
  readonly hint = HINT;
  readonly aafp = AAFP;
  readonly irs = IRS;
  readonly meps = MEPS;
  readonly nhe = NHE;
  readonly medicareFees = MEDICARE_FEES;

  /** The Weekly Show episode, opened at a given second. */
  at(seconds: number): string {
    return `${EPISODE}&t=${seconds}s`;
  }

  readonly parts: Part[] = [
    {
      title: 'Lower the premium for people who have a membership',
      lead: 'If you pay a primary care practice directly, you should not also pay your insurer for the same care.',
      points: [
        {
          label: 'What changes',
          text: 'Your insurance stops covering routine primary care for you, and your premium drops by what that care would have cost it.',
        },
        {
          label: 'Nobody is locked in',
          text: 'You can start or stop in any month. If you stop, your practice closes or you move, your insurance covers your primary care again right away and your premium goes back up.',
        },
        {
          label: 'What counts',
          text: 'To get the lower premium, a membership has to let you leave with a month’s notice, whether you pay by the month or by the year.',
        },
        {
          label: 'The size',
          text: 'The cut is smaller than the fee. It closes part of the gap, not all of it. But you stop paying for the same care twice.',
        },
      ],
      credit:
        'Since January 2026, federal law lets you pair a membership of up to $150 a month, ' +
        'or $300 when it covers more than one person, with a health savings account, a ' +
        'tax-free account for medical costs. The limits rise with inflation. That ended a ' +
        'rule that barred people with a membership from putting money in one. It did not ' +
        'end paying twice. The change spent a decade as a bill, the Primary Care Enhancement ' +
        'Act, led in the Senate since 2015 by Senator Bill Cassidy of Louisiana. Former ' +
        'Representative Earl Blumenauer of Oregon carried it in the House from 2019.',
      figure: '$99',
      why: 'a month was the median fee people paid on their own in 2025. That is from Hint Health, which sells software to these practices, and covers 2,700 clinicians and 1.4 million members. Counting only primary care doctors’ services, the country spends roughly $25 to $60 a month per person, depending on the measure.',
      sources: [
        HINT,
        IRS,
        { label: 'Primary Care Enhancement Act, 2019', href: 'https://www.govinfo.gov/content/pkg/BILLS-116hr3708ih/html/BILLS-116hr3708ih.htm' },
        { label: 'Primary Care Enhancement Act, 2025', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s1719is/html/BILLS-119s1719is.htm' },
        MEPS,
        NHE,
      ],
      glow: 'glow-left',
    },
    {
      title: 'Give people with low incomes money for a membership, in an account they control',
      lead: 'Someone who cannot afford a membership gets a primary care allowance from the public.',
      points: [
        {
          label: 'In their name',
          text: 'It sits in an account in their name and can only pay a membership fee.',
        },
        {
          label: 'Their choice',
          text: 'They pick the practice and can move to another one any month.',
        },
        {
          label: 'No claims',
          text: 'The practice still has one relationship, with its patient, and sends no claim to anyone.',
        },
        {
          label: 'Health centers',
          text: 'A community health center can offer a membership and take the allowance too. For that patient it stops billing per visit. Its federal grant, which helps pay for people with no coverage, stays separate.',
        },
      ],
      credit:
        'A bill from Senator Marsha Blackburn of Tennessee, the Medicaid Primary Care ' +
        'Improvement Act, would say plainly that Medicaid, the public program for people ' +
        'with low incomes, may use direct primary care. Today the law does not clearly ' +
        'allow it. The House passed an earlier version in March 2024 and the Senate did ' +
        'not take it up. The House bill in this Congress is from Representatives Dan ' +
        'Crenshaw of Texas and Kim Schrier of Washington. Under these bills the state ' +
        'pays the practice. Here the money goes to the patient\u2019s account.',
      figure: '8.3%',
      why: 'lower expected medical costs than their coworkers is what members had in the best study so far, by the kind of risk score insurers use. Its authors say the model tends to draw healthier patients when an employer offers it as a choice. An allowance is how people with less money and more illness get in.',
      sources: [
        MILLIMAN,
        {
          label: 'Medicaid bill, S. 3298',
          href: 'https://www.govinfo.gov/content/pkg/BILLS-119s3298is/html/BILLS-119s3298is.htm',
        },
        { label: 'House bill, H.R. 1162', href: 'https://www.govinfo.gov/content/pkg/BILLS-119hr1162ih/html/BILLS-119hr1162ih.htm' },
        { label: 'House-passed bill, 2024', href: 'https://www.govinfo.gov/content/pkg/BILLS-118hr3836rfs/html/BILLS-118hr3836rfs.htm' },
      ],
      glow: 'glow-blue glow-tl',
    },
    {
      title: 'Pay for the tests, scans and prescriptions a membership doctor orders',
      lead: 'If your membership doctor orders a test, a scan, a prescription or a specialist visit, your insurance pays for it the same as it would for any other doctor.',
      points: [
        {
          label: 'No second sign-off',
          text: 'No second doctor has to approve the order.',
        },
        {
          label: 'Medicare already does this',
          text: 'A doctor who has formally opted out of Medicare can still order and certify tests and services for Medicare patients. Insurers with a network often do not accept such orders. Insurers should follow Medicare’s rule.',
        },
        {
          label: 'Same limits',
          text: 'Your insurance’s drug list and approval rules still apply, the same as for any other doctor.',
        },
      ],
      figure: '32',
      why: 'states had passed a direct primary care law by 2024, by the count of a site that tracks them. As I read those laws, they say a membership is not insurance, which is what lets these practices exist. They do not make an insurer accept a membership doctor’s referral.',
      sources: [
        { label: 'DPC Frontier', href: 'https://www.dpcfrontier.com/states' },
        OPT_OUT,
      ],
      glow: 'glow-teal glow-br',
    },
    {
      title: 'Let the patient choose a membership, not the doctor',
      lead: 'Whether your primary care is paid by membership should be your choice, one patient at a time.',
      points: [
        {
          label: 'Today',
          text: 'A doctor who bills Medicare cannot charge a membership fee for care Medicare covers. To charge one, the doctor has to opt out of Medicare for every Medicare patient, two years at a time.',
        },
        {
          label: 'Instead',
          text: 'You tell your insurer that you get your primary care by membership, and you can change that in any month.',
        },
        {
          label: 'What your insurer does',
          text: 'It pays your practice nothing for that care and rejects any claim for it.',
        },
        {
          label: 'Everyone else',
          text: 'The same practice can still bill insurance for patients who have not chosen a membership. So a practice can change over gradually, and nobody loses their doctor because they cannot pay the fee.',
        },
      ],
      credit:
        'Letting a patient and a doctor make this agreement one patient at a time, without ' +
        'the doctor opting out, was proposed by Senators Rand Paul of Kentucky and Lisa ' +
        'Murkowski of Alaska in the Medicare Patient Empowerment Act of 2023. They brought ' +
        'it back in May 2026 as the Legalizing Premium Health Care Act. One difference: ' +
        'under their bill the patient can still claim Medicare\u2019s usual payment for ' +
        'the care. Here insurance pays nothing for it.',
      figure: '2 years',
      why: 'is how long a doctor\u2019s opt-out from Medicare lasts. It renews automatically, and during it the doctor cannot bill Medicare for any patient, except for emergency or urgent care.',
      sources: [
        OPT_OUT,
        MEDICARE_FEES,
        {
          label: 'Opt-out rules, 42 CFR 405',
          href: 'https://www.law.cornell.edu/cfr/text/42/part-405/subpart-D',
        },
        {
          label: 'Medicare Patient Empowerment Act, 2023',
          href: 'https://www.govinfo.gov/content/pkg/BILLS-118s3403is/html/BILLS-118s3403is.htm',
        },
        { label: 'Legalizing Premium Health Care Act, 2026', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s4583is/html/BILLS-119s4583is.htm' },
      ],
      glow: 'glow-rose glow-tl',
    },
    {
      title: 'Keep insurers from owning membership practices',
      lead: 'A membership practice works because the doctor answers to the patient.',
      points: [
        {
          label: 'The risk',
          text: 'That ends when an insurer or an investor buys the practice.',
        },
        {
          label: 'The rule',
          text: 'An insurer cannot own the doctors it pays. That rule should cover membership practices too.',
        },
      ],
      credit:
        'The ownership rule comes from the Break Up Big Medicine Act, a 2026 bill by ' +
        'Senators Elizabeth Warren of Massachusetts and Josh Hawley of Missouri. It covers ' +
        'insurers, drug benefit managers and drug wholesalers. It does not cover ' +
        'investors. A September 2026 bill reaches outside owners such as private equity, with exceptions ' +
        'for hospitals and nonprofits: the Stop Corporate Takeovers of ' +
        'Physicians Act, from Senator Warren with Senators Ron Wyden and Jeff Merkley of ' +
        'Oregon, and from Representative Val Hoyle of Oregon in the House. The ' +
        'ownership rule is change 8 in my list of changes to medical insurance.',
      figure: '84% to 60%',
      why: 'is how far independent ownership fell between 2018 and 2023 among practices that charge a membership or retainer fee, in a study by Jane Zhu and colleagues. More of them now belong to outside owners.',
      sources: [
        {
          label: 'Harvard Medical School, on the study',
          href: 'https://hms.harvard.edu/news/how-much-are-concierge-medicine-direct-primary-care-growing',
        },
        { label: 'Break Up Big Medicine Act, 2026', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s3822is/html/BILLS-119s3822is.htm' },
        { label: 'Stop Corporate Takeovers of Physicians Act, 2026', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s5419is/html/BILLS-119s5419is.htm' },
      ],
      glow: 'glow-violet glow-left',
    },
    {
      title: 'Train more people for primary care, and build practices as teams',
      lead: 'This is the hard limit.',
      points: [
        {
          label: 'The math',
          text: 'A membership doctor sees far fewer patients, which is why visits are long. Every doctor who moves from 2,000 patients to 500 leaves 1,500 people looking for a new one.',
        },
        {
          label: 'What to do',
          text: 'More training places for primary care, and practices built as teams.',
        },
        {
          label: 'A team',
          text: 'A doctor and two nurse practitioners might care for 1,500 to 2,000 people. That is about 600 each, not 500 per doctor, and it still takes many more clinicians than the country has.',
        },
      ],
      credit:
        'The closest bills are narrower, and none is law. In 2023 Senators Bernie Sanders of Vermont and Roger ' +
        'Marshall of Kansas proposed more money for health centers, the National Health ' +
        'Service Corps and teaching health centers. It cleared committee and went no ' +
        'further. A 2025 bill led by Senators John Boozman of Arkansas and Raphael ' +
        'Warnock of Georgia would add up to 14,000 residency places over seven years. ' +
        'In December 2026 Senator Sanders said he will bring a primary care bill in the ' +
        'next Congress.',
      figure: '500',
      why: 'patients per doctor, about, is what family physicians reported in a 2026 survey about this model. About half of them were in membership practices. Conventional doctors often carry 2,000 or more. One federal projection puts the country about 109,000 primary care doctors short by 2039.',
      sources: [
        AAFP,
        MILLIMAN,
        {
          label: "Federal projection, reported by Becker's",
          href: 'https://www.beckershospitalreview.com/workforce/physician-shortage-to-top-208000-by-2039-hrsa/',
        },
        { label: 'Primary care and workforce bill, 2023', href: 'https://www.govinfo.gov/content/pkg/BILLS-118s2840rs/html/BILLS-118s2840rs.htm' },
        { label: 'Residency places bill, 2025', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s2439is/html/BILLS-119s2439is.htm' },
        {
          label: 'Senator Sanders, December 2026',
          href: 'https://www.sanders.senate.gov/press-releases/prepared-remarks-sanders-wyden-announce-joint-support-for-medicare-for-all-hearings-holding-pharmaceutical-and-insurance-ceos-accountable/',
        },
      ],
      glow: 'glow-amber glow-bl',
    },
    {
      title: 'Let practices pass on wholesale prices, and count them toward your yearly limit',
      lead: 'Some membership practices already get their patients low prices. Let every practice do it.',
      points: [
        {
          label: 'What they do now',
          text: 'They buy common generic medicines wholesale and hand them out at close to cost. They get routine lab tests at the rate a lab charges a doctor’s office, and make cash deals for X-rays and scans.',
        },
        {
          label: 'Medicines',
          text: 'Allow practices to dispense generic medicines in every state, at cost plus a small posted fee, so nobody profits from what they prescribe.',
        },
        {
          label: 'Posted prices',
          text: 'You pay whichever is lower: the practice’s price, or what you would owe through your insurance.',
        },
        {
          label: 'It counts',
          text: 'Either way it counts toward your yearly limit. The practice reports the purchase, and your insurance still pays the practice nothing.',
        },
        {
          label: 'What insurers learn',
          text: 'An insurer should not pay more for a test than a small practice can get it for.',
        },
      ],
      credit:
        'Membership practices worked this out themselves. Mark Cuban\u2019s Cost Plus Drugs ' +
        'does the same for pharmacy: the cost of the drug, a 15% markup, a pharmacy fee and ' +
        'shipping, all posted.',
      prices: {
        // Bar lengths are each price as a share of the highest, $1,276.
        bars: [
          { label: 'Medicare, to a hospital', value: '$267', percent: 21, tone: 'plain' },
          { label: 'Through a membership practice', value: 'About $400', percent: 31, tone: 'good' },
          { label: 'Private insurance, to a hospital', value: '$1,276', percent: 100, tone: 'warn' },
        ],
        rows: [
          {
            item: 'MRI',
            detail: 'Hospital price is for a leg joint',
            practice: 'About $400',
            insurer: '$1,276',
            medicare: '$267',
          },
          {
            item: 'CT scan',
            detail: 'Hospital price is for the head',
            practice: 'About $200',
            insurer: '$813',
            medicare: '$137',
          },
          {
            item: 'Mammogram',
            detail: 'Both breasts',
            practice: '$80',
            insurer: '$289',
            medicare: '$129',
          },
        ],
        notes: [
          {
            label: 'Not like for like',
            text: 'The practice prices are what two doctors in the model reported, in sources from 2019 and 2020. The others are the typical price hospitals had negotiated with private insurers in 2021, and Medicare’s rate for the same scan.',
          },
          {
            label: 'Medicare',
            text: 'It already pays less than the practices do for the MRI and the CT scan, though not for the mammogram. The gap to close is with private insurance.',
          },
          {
            label: 'X-ray',
            text: 'One of those doctors put a plain X-ray at about $45. I found no sourced insurance price to set beside it.',
          },
          {
            label: 'Medicines',
            text: 'In a 2026 study of people with job insurance, when a generic cost the patient more than $15, Cost Plus Drugs was cheaper nearly 80% of the time. Where the patient paid more than $100, the typical bill was about $140 through their insurance and about $25 at Cost Plus.',
          },
        ],
        sources: [
          {
            label: 'Johns Hopkins, on its 2021 hospital price study',
            href: 'https://carey.jhu.edu/articles/hospital-prices-radiology-services-higher-medicare-rates-study',
          },
          {
            label: 'University of Pennsylvania, on the 2026 medicines study',
            href: 'https://ldi.upenn.edu/our-work/research-updates/cost-plus-drugs-beats-health-insurance-for-high-cost-generics/',
          },
        ],
      },
      figure: '$400',
      why: 'is about what an MRI costs through a membership practice, and about $45 for an X-ray, one practice founder told a Senate committee in 2019. In a 2020 survey, 57% of doctors in the model dispensed medicines. Figures like these come from the practices themselves. I have found no independent study of what patients save.',
      sources: [
        {
          label: 'Dr. Josh Umbehr, Senate testimony, 2019',
          href: 'https://www.help.senate.gov/imo/media/doc/Umbehr.pdf',
        },
        MILLIMAN,
        {
          label: 'DPC Frontier, on dispensing by state',
          href: 'https://dpcfrontier.com/dispensing-medications',
        },
        { label: 'Cost Plus Drugs, on its prices', href: 'https://costplusdrugs.com/faq/' },
      ],
      glow: 'glow-teal glow-tl',
    },
  ];

  /** Bills and law set beside this page. No href marks this page's own row. */
  readonly comparisons: Comparison[] = [
    {
      name: 'This page',
      from: 'My proposal',
      pays: 'The patient, or a public allowance in the patient\u2019s account',
      reaches: 'Medicare Step-Up or a public option first',
      premium: 'Lower for members',
      orders: 'Covered',
      feeLimit: 'None, except that the allowance counts as full payment',
    },
    {
      name: 'Health savings account rule',
      from: 'Law since January 2026',
      href: 'https://www.irs.gov/pub/irs-drop/n-26-05.pdf',
      pays: 'The patient, or the patient\u2019s account',
      reaches: 'People with high-deductible insurance',
      premium: 'No change',
      orders: 'Not addressed',
      feeLimit: '$150 a month, $300 for more than one person',
    },
    {
      name: 'Medicaid Primary Care Improvement Act',
      from: 'Senator Blackburn; Representatives Crenshaw and Schrier, 2025',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s3298is/html/BILLS-119s3298is.htm',
      pays: 'State Medicaid, a fixed fee',
      reaches: 'People on Medicaid, if their state chooses',
      premium: 'No change',
      orders: 'Not addressed',
      feeLimit: 'None',
    },
    {
      name: 'Legalizing Premium Health Care Act',
      from: 'Senators Paul and Murkowski, 2026',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s4583is/html/BILLS-119s4583is.htm',
      pays: 'The patient, who can still claim Medicare\u2019s payment',
      reaches: 'People on Medicare, but not those also on Medicaid',
      premium: 'No change',
      orders: 'Not addressed',
      feeLimit: 'None',
    },
    {
      name: 'Pay PCPs Act',
      from: 'Senators Whitehouse and Cassidy, 2026',
      href: 'https://www.govinfo.gov/content/pkg/BILLS-119s5269is/html/BILLS-119s5269is.htm',
      pays: 'Medicare, which could pay part monthly and part per visit',
      reaches: 'People in standard Medicare',
      premium: 'No change',
      orders: 'Not addressed',
      feeLimit: 'Does not apply',
    },
  ];

  readonly doubts: Doubt[] = [
    {
      title: 'The evidence is thin',
      points: [
        'The best study covers one employer for two years.',
        'Members used the emergency room 41% less. Hospital admissions were 20% lower, but that could have been chance.',
        'In the study’s middle estimate the employer’s health care costs rose 1.3%, counting the fees and the deductible it waived for members. Its estimates ran from 7.8% higher to 5.2% lower.',
        'I have found no controlled study since.',
        'I believe in this model more than the evidence yet supports. Any insurer that makes room for it should measure the results and publish them.',
      ],
      sources: [
        MILLIMAN,
      ],
    },
    {
      title: 'It costs more up front, and the premium cut does not cover it',
      points: [
        '$99 a month is about $1,200 a year for one person.',
        'Counting only primary care doctors’ services, the country spends roughly $300 to $700 per person a year, depending on the measure. So the cut would cover about a quarter to 60% of the fee.',
        'The bet is that more primary care means fewer emergency visits and hospital stays. The one good study did not show that paying for itself.',
      ],
      sources: [
        HINT,
        MEPS,
        NHE,
      ],
    },
    {
      title: 'The premium cut can be gamed',
      points: [
        'Healthy people could take the membership and the cut, leaving the insurer with sicker members and higher costs.',
        'The usual fix is to set the cut by age group, from the insurer’s average primary care cost for that group, not person by person. That still favors the healthy a little.',
        'Letting people start and stop in any month makes gaming easier too. I would still not lock anyone in.',
      ],
      sources: [],
    },
    {
      title: 'An allowance means public rules',
      points: [
        'A practice could turn patients away or charge more than the allowance.',
        'So a practice that takes it would have to take anyone who comes and accept it as full payment.',
        'That is the public setting terms. I accept that for the allowance, not for the visit.',
        'It is still public money, and someone has to decide who qualifies.',
      ],
      sources: [],
    },
    {
      title: 'There are not enough doctors',
      points: [
        'If every practice switched tomorrow, most people would have no doctor.',
        'Change 6 is a direction, not a worked-out proposal. I have not said how many training places, who pays for them, or how long it takes.',
      ],
      sources: [],
    },
    {
      title: 'The low prices are for the cheap things',
      points: [
        'Wholesale deals cover generic medicines, routine lab tests and basic scans.',
        'They do little for brand-name drugs, which were 80% of drug spending in a 2022 federal report.',
        'A handful of states bar or tightly limit doctors from dispensing medicines, and others add permits or conditions. The usual worry, as I understand it, is that a doctor who sells what they prescribe has a reason to prescribe more.',
        'Where insurance has low costs at the counter, these deals matter less. They help most where deductibles are high, as they are today.',
      ],
      sources: [
        {
          label: 'Federal health department, 2022',
          href: 'https://aspe.hhs.gov/sites/default/files/documents/88c547c976e915fc31fe2c6903ac0bc9/sdp-trends-prescription-drug-spending.pdf',
        },
        {
          label: 'DPC Frontier, on dispensing by state',
          href: 'https://dpcfrontier.com/dispensing-medications',
        },
      ],
    },
    {
      title: 'Two kinds of patient in one waiting room',
      points: [
        'Change 4 lets a practice have members and patients it bills insurance for. Members could get the long visits and everyone else what is left.',
        'A practice could also push people to join: pay the fee, or wait three weeks.',
        'So a practice could not drop a patient, or make them wait longer, for saying no to a membership. That is a public rule, but only on the side of the practice that insurance pays for.',
        'The cleaner choice is all members and no insurance billing, which is today’s opt-out. I did not pick it because it leaves the most people without a doctor.',
      ],
      sources: [],
    },
    {
      title: 'It starts with coverage that does not exist yet',
      points: [
        'Changes 1, 3, 4 and 7 are written first for Medicare Step-Up or a public option, and neither is law.',
        'Until either is, the same rules could be asked of private insurers, and I expect they would resist.',
      ],
      sources: [],
    },
    {
      title: 'Health centers could lose money on the allowance',
      points: [
        'Community health centers cared for 32.7 million people in 2025, most with low incomes, and kept about 1 cent of each dollar they took in.',
        'Medicaid is their largest source of money and pays them per visit, at a rate set under federal law. They also do more for each patient than a membership practice does, so an allowance set at a typical fee may fall short.',
        'Federal law already says a center can be paid another way only if it agrees, and it must get at least what per-visit payment would have given it. I would keep that floor.',
        'It means the public tops up a practice, which bends my one rule. I accept that for health centers, because they must take everyone, whatever they can pay.',
        'Oregon has paid some of its health centers a monthly amount per patient since 2013. A study from Oregon Health & Science University found those centers provided 42% fewer traditional services than comparison centers, all of it from less imaging. A companion study found more phone and electronic visits.',
        'I have found none showing what it did to patients’ health or to total cost.',
      ],
      sources: [
        {
          label: 'KFF, 2026',
          href: 'https://www.kff.org/medicaid/issue-brief/community-health-center-patients-financing-and-services',
        },
        {
          label: 'Government Accountability Office, 2024',
          href: 'https://www.gao.gov/assets/d24106815.pdf',
        },
        {
          label: 'Oregon Health Authority, on its payment model',
          href: 'https://www.oregon.gov/oha/HSD/OHP/Tools/APM%20FAQs.pdf',
        },
        {
          label: 'Oregon Health & Science University, on its study',
          href: 'https://www.eurekalert.org/news-releases/474159',
        },
        {
          label: 'National Association of Community Health Centers, 2017',
          href: 'https://www.nachc.org/wp-content/uploads/2023/03/Oregon-FQHC-APM-December-2017.pdf',
        },
      ],
    },
  ];
}
