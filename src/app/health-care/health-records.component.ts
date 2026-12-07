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
  /** The figure that shows what rides on it, then the sentence it sits in. */
  figure: string;
  why: string;
  sources: Source[];
  /** Glow classes, varied card to card. */
  glow: string;
}

const PURPOSES: Source = {
  label: 'Network rules, August 2026',
  href: 'https://rce.sequoiaproject.org/wp-content/uploads/2026/07/Exchange-Purposes-SOP-v5.1_7.1.2026_508.pdf',
};
const HOSPITALS_2025: Source = {
  label: 'Federal health IT office, 2026',
  href: 'https://healthit.gov/data/data-briefs/interoperable-exchange-of-patient-health-information-among-u-s-hospitals-2025/',
};

/**
 * Marcus's proposal for health records that follow the patient. The format, the
 * law and the national network already exist; what is missing is a duty to
 * answer, a neutral referee and a reliable way to match a patient. An opinion
 * page and a working draft: every figure carries its source, what is not yet
 * worked out is listed as such, and the page asks readers to correct it.
 */
@Component({
  selector: 'app-health-records',
  imports: [RouterLink, QuillquestShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './health-care.scss',
  templateUrl: './health-records.component.html',
})
export class HealthRecordsComponent {
  readonly updated = 'December 7, 2026';

  readonly parts: Part[] = [
    {
      title: 'A valid request gets an answer',
      what:
        'If you provide health care in the United States, you join the national network and ' +
        'you answer every approved kind of request. That means every hospital, clinic, ' +
        'practice and nursing home, not only the ones that choose to. Today joining is ' +
        'voluntary and only two kinds must be answered. The rules say members MAY answer an insurer asking ' +
        'about a claim, and SHOULD answer requests for care coordination, public health and ' +
        'benefit decisions. For insurers, the answer should be limited to what the claim ' +
        'needs. This would take an act of Congress. The law behind the network does not ' +
        'require anyone to adopt it, and a Medicare rule would reach only the providers that ' +
        'take Medicare.',
      figure: '$38.4 billion',
      why: 'is what Medicare and Medicaid paid hospitals and clinicians from 2011 through September 2018 to adopt electronic records. The public helped pay for these systems. Answering a valid request is a fair condition.',
      sources: [
        {
          label: 'Medicare, 2018',
          href: 'https://www.cms.gov/regulations-and-guidance/legislation/ehrincentiveprograms/downloads/september2018_summaryreport.pdf',
        },
        PURPOSES,
        {
          label: 'Federal rule, 2024',
          href: 'https://www.govinfo.gov/content/pkg/FR-2024-12-16/html/2024-29163.htm',
        },
        { label: 'The law', href: 'https://www.law.cornell.edu/uscode/text/42/300jj-11' },
      ],
      glow: 'glow-left',
    },
    {
      title: 'An independent body decides who is valid, and fees stay at cost',
      what:
        'Pass a test run by an independent body, show you are a real institution with a valid ' +
        'reason, and you get the data. Today a dispute over whether a requester is legitimate ' +
        'goes to a council chosen from the members themselves. The network revised its ' +
        'process for vetting requesters in August 2026, and rules for investigations and a list of ' +
        'restricted participants are on its to-do list. I would have a body that sells no ' +
        'record system vet requesters before they connect. Answers to treatment and patient ' +
        'requests are already free. I would hold fees for the other kinds to cost.',
      figure: '43.7%',
      why: "of acute care hospitals used Epic's record system in 2025, and 21.9% used Oracle Health's. Both companies run networks on the national network, and both have seats on the committee that governs an older network, Carequality. Epic says about half of its record exchanges are with organizations that do not use Epic.",
      sources: [
        {
          label: 'KLAS, via TechTarget',
          href: 'https://www.techtarget.com/searchhealthit/news/366643293/Health-systems-delay-EHR-purchases-amid-uncertainty-rising-AI-investment',
        },
        {
          label: 'Dispute process',
          href: 'https://rce.sequoiaproject.org/wp-content/uploads/2022/01/SOP-Dispute-Resolution-Process-FINAL.pdf',
        },
        { label: 'Carequality committee', href: 'https://carequality.org/steering-committee/' },
        { label: 'Epic', href: 'https://www.epic.com/sharing' },
        {
          label: 'Network operator, August 2026',
          href: 'https://rce.sequoiaproject.org/wp-content/uploads/2026/07/8.18.26-RCE-Info-Call_final.pdf',
        },
        PURPOSES,
      ],
      glow: 'glow-blue glow-tl',
    },
    {
      title: 'One reliable way to match a patient',
      what:
        'A record is no use if it cannot be tied to the right person. The United States has ' +
        'no national patient number. Since 1998 Congress has barred the federal health ' +
        'department from spending money to adopt one, and the 2026 spending law repeats the ' +
        'ban. I would lift it so the work can start; lifting it creates no number, it only ' +
        'lets the department work on one. Meanwhile I would test every record system against ' +
        'one matching standard. A 2025 House bill, the MATCH IT Act, would standardize the ' +
        'patient details that systems record and define how a match rate is measured.',
      figure: '50%',
      why: 'of records, at the low end, were matched to the right person when organizations exchanged them, a 2014 study found; the Government Accountability Office cited it in 2019. That figure is old. In 2025 hospitals still listed matching patients among their common barriers to exchange.',
      sources: [
        { label: 'GAO, 2019', href: 'https://www.gao.gov/assets/gao-19-197.pdf' },
        {
          label: '2026 spending law, section 510',
          href: 'https://www.govinfo.gov/content/pkg/PLAW-119publ75/html/PLAW-119publ75.htm',
        },
        HOSPITALS_2025,
        {
          label: 'MATCH IT Act sponsors, 2025',
          href: 'https://kelly.house.gov/media/press-releases/reps-kelly-foster-reintroduce-match-it-act-streamline-americans-health-care',
        },
      ],
      glow: 'glow-teal glow-br',
    },
  ];
}
