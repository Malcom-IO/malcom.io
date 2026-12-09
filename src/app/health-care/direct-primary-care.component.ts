import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuillquestShellComponent } from '../quillquest/quillquest-shell.component';

interface Source {
  label: string;
  href: string;
}

interface Part {
  title: string;
  what: string;
  /** Whose idea, law or finding this builds on, when there is one. */
  credit?: string;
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
 * how a public plan should make room for it, in six changes. The money always goes from the
 * patient to the practice; the plan never pays the practice. An opinion page and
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
  readonly updated = 'December 9, 2026';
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
      title: 'A lower premium if you have a membership',
      what:
        'If you pay a primary care practice directly, the public plan stops covering routine ' +
        'primary care for you, and your premium drops by what that care would have cost ' +
        'the plan. Nobody is locked in. You can start or stop in any month. If you stop, ' +
        'your practice closes or you move, the plan covers your primary care again right ' +
        'away and your premium goes back up. To count for the lower premium, a membership ' +
        'has to let you leave with a month\u2019s notice, whether you pay by the month or ' +
        'by the year. Be clear about the size: the cut is smaller ' +
        'than the fee. It closes part of the gap, not all of it. But you stop paying for ' +
        'the same care twice.',
      credit:
        'Since January 2026, federal law lets you pair a membership of up to $150 a month ' +
        'with a health savings account, a tax-free account for medical costs. That ended a ' +
        'rule that barred people with a membership from putting money in one. It did not ' +
        'end paying twice.',
      figure: '$99',
      why: 'a month was the median fee people paid on their own in 2025. That is from Hint Health, which sells software to these practices, and covers 2,700 clinicians and 1.4 million members. Counting only primary care doctors’ services, the country spends roughly $25 to $60 a month per person, depending on the measure.',
      sources: [HINT, IRS, MEPS, NHE],
      glow: 'glow-left',
    },
    {
      title: 'An allowance for people with low incomes, in an account they control',
      what:
        'Someone who cannot afford a membership gets a primary care allowance from the ' +
        'public. It sits in an account in their name and can only pay a membership fee. ' +
        'They pick the practice and can move to another one any month. The practice still ' +
        'has one relationship, with its patient, and sends no claim to anyone. A community ' +
        'health center can offer a membership and take the allowance too. For that patient ' +
        'it stops billing per visit. Its federal grant, which helps pay for people with no ' +
        'coverage, stays separate.',
      credit:
        'A bill from Senator Marsha Blackburn would say plainly that Medicaid, the public ' +
        'program for people with low incomes, may use direct primary care. Today the law ' +
        'does not clearly allow it.',
      figure: '8.3%',
      why: 'lower expected medical costs than their coworkers is what members had in the best study so far, by the kind of risk score insurers use. Its authors say the model tends to draw healthier patients when an employer offers it as a choice. An allowance is how people with less money and more illness get in.',
      sources: [
        MILLIMAN,
        {
          label: 'Medicaid bill, S. 3298',
          href: 'https://www.govinfo.gov/content/pkg/BILLS-119s3298is/html/BILLS-119s3298is.htm',
        },
      ],
      glow: 'glow-blue glow-tl',
    },
    {
      title: 'The plan treats your doctor’s orders like any other doctor’s',
      what:
        'A test, a scan, a prescription or a referral from a membership doctor is covered ' +
        'by the public plan. No second doctor has to sign off. Standard Medicare already ' +
        'works this way: a doctor who has formally opted out of Medicare can still order ' +
        'and certify tests and services for Medicare patients. Plans with a network often do not. The public plan ' +
        'should copy Medicare’s rule. Its drug list and approval rules still apply, the ' +
        'same as for any other doctor.',
      figure: '32',
      why: 'states had passed a direct primary care law by 2024, by the count of a site that tracks them. As I read those laws, they say a membership is not insurance, which is what lets these practices exist. They do not make an insurer accept a membership doctor’s referral.',
      sources: [
        { label: 'DPC Frontier', href: 'https://www.dpcfrontier.com/states' },
        OPT_OUT,
      ],
      glow: 'glow-teal glow-br',
    },
    {
      title: 'The patient chooses, not the doctor',
      what:
        'Today a doctor who bills Medicare cannot charge a membership fee for care Medicare ' +
        'covers. To charge one, the doctor has to opt out of Medicare for every Medicare ' +
        'patient, two years at a time. Make it the patient\u2019s choice instead. You tell ' +
        'the plan that you get your primary care by membership, and you can change that in ' +
        'any month. The plan then ' +
        'pays your practice nothing for that care and rejects any claim for it. The same ' +
        'practice can still bill the plan for patients who have not chosen a membership. ' +
        'So a practice can change over gradually, and nobody loses their doctor because ' +
        'they cannot pay the fee.',
      credit:
        'Letting a patient and a doctor make this agreement one patient at a time, without ' +
        'the doctor opting out, was proposed by Senators Rand Paul and Lisa Murkowski in ' +
        'the Medicare Patient Empowerment Act of 2023. Senator Paul has a related bill in ' +
        'this Congress.',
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
        {
          label: 'Senator Paul, on his 2026 bill',
          href: 'https://www.paul.senate.gov/dr-rand-paul-introduces-the-legalizing-premium-health-care-act/',
        },
      ],
      glow: 'glow-rose glow-tl',
    },
    {
      title: 'Practices stay independent',
      what:
        'A membership practice works because the doctor answers to the patient. That ends ' +
        'when an insurer or an investor buys the practice. The rule that an insurer cannot ' +
        'own the doctors it pays should cover membership practices too.',
      credit:
        'The ownership rule comes from bills by Senators Elizabeth Warren and Josh Hawley. ' +
        'It is change 8 in my list of changes to medical insurance.',
      figure: '84% to 60%',
      why: 'is how far independent ownership fell between 2018 and 2023 among practices that charge a membership or retainer fee, in a study by Jane Zhu and colleagues. More of them now belong to outside owners.',
      sources: [
        {
          label: 'Harvard Medical School, on the study',
          href: 'https://hms.harvard.edu/news/how-much-are-concierge-medicine-direct-primary-care-growing',
        },
      ],
      glow: 'glow-violet glow-left',
    },
    {
      title: 'More people to do the work',
      what:
        'This is the hard limit. A membership doctor sees far fewer patients, which is why ' +
        'visits are long. Every doctor who moves from 2,000 patients to 500 leaves 1,500 ' +
        'people looking for a new one. So: more training places for primary care, and ' +
        'practices built as teams. A doctor and two nurse practitioners might care for ' +
        '1,500 to 2,000 people. That is about 600 each, not 500 per doctor, and it still ' +
        'takes many more clinicians than the country has.',
      figure: '500',
      why: 'patients per doctor, about, is what family physicians reported in a 2026 survey about this model. About half of them were in membership practices. Conventional doctors often carry 2,000 or more. One federal projection puts the country about 109,000 primary care doctors short by 2039.',
      sources: [
        AAFP,
        MILLIMAN,
        {
          label: "Federal projection, reported by Becker's",
          href: 'https://www.beckershospitalreview.com/workforce/physician-shortage-to-top-208000-by-2039-hrsa/',
        },
      ],
      glow: 'glow-amber glow-bl',
    },
  ];
}
