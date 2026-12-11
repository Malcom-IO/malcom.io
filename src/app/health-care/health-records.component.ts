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

/** A gap or an open question, as short points. */
interface Topic {
  title: string;
  bars?: Bars;
  points: string[];
  sources: Source[];
}

/** One change set beside today's law and the bills in Congress. */
interface Comparison {
  change: string;
  today: string;
  mine: string;
  bills: string;
  sources: Source[];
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
  readonly updated = 'December 11, 2026';

  readonly parts: Part[] = [
    {
      title: 'A valid request gets an answer',
      lead: 'If you provide health care in the United States, you join the national network and you answer every approved kind of request.',
      points: [
        {
          label: 'Who',
          text: 'That means every hospital, clinic, practice and nursing home, not only the ones that choose to.',
        },
        {
          label: 'Today',
          text: 'Joining is voluntary and only two kinds must be answered. The rules say members MAY answer an insurer asking about a claim, and SHOULD answer requests for care coordination, public health and benefit decisions.',
        },
        {
          label: 'Insurers',
          text: 'For insurers, the answer should be limited to what the claim needs.',
        },
        {
          label: 'What it takes',
          text: 'This would take an act of Congress. The law behind the network does not require anyone to adopt it, and a Medicare rule would reach only the providers that take Medicare.',
        },
      ],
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
      lead: 'Pass a test run by an independent body, show you are a real institution with a valid reason, and you get the data.',
      points: [
        {
          label: 'Today',
          text: 'A dispute over whether a requester is legitimate goes to a council chosen from the members themselves.',
        },
        {
          label: 'The network’s steps',
          text: 'The network revised its process for vetting requesters in August 2026, and rules for investigations and a list of restricted participants are on its to-do list.',
        },
        {
          label: 'Instead',
          text: 'I would have a body that sells no record system vet requesters before they connect.',
        },
        {
          label: 'Fees',
          text: 'Answers to treatment and patient requests are already free. I would hold fees for the other kinds to cost.',
        },
      ],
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
      lead: 'A record is no use if it cannot be tied to the right person.',
      points: [
        {
          label: 'Today',
          text: 'The United States has no national patient number. Since 1998 Congress has barred the federal health department from spending money to adopt one, and the 2026 spending law repeats the ban.',
        },
        {
          label: 'Lift the ban',
          text: 'I would lift it so the work can start. Lifting it creates no number. It only lets the department work on one.',
        },
        {
          label: 'Meanwhile',
          text: 'I would test every record system against one matching standard.',
        },
        {
          label: 'Closest bill',
          text: 'Not law, and narrower than this. The MATCH IT Act would standardize the patient details that systems record and define how a match rate is measured. Representatives Mike Kelly of Pennsylvania and Bill Foster of Illinois brought it in the House in 2025. Senators Mark Warner of Virginia and Jim Banks of Indiana brought it in the Senate in August 2026. It creates no patient number and leaves the ban alone.',
        },
      ],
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
        { label: 'Senate MATCH IT Act, 2026', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s5246is/html/BILLS-119s5246is.htm' },
      ],
      glow: 'glow-teal glow-br',
    },
  ];

  /** Each change beside what the law requires now and what bills in Congress would add. */
  readonly comparisons: Comparison[] = [
    {
      change: '1. A valid request gets an answer',
      today:
        'Patients have a right to a copy within 30 days. Blocking exchange is barred, but nobody has to join the network or answer.',
      mine: 'Every provider joins and answers every approved kind of request.',
      bills:
        'None requires joining or answering. Senator Bill Cassidy of Louisiana’s privacy bill writes rules for apps and other holders of health data that today’s privacy law does not cover, including a patient’s right to send that data on to someone they choose.',
      sources: [
        { label: 'Patient access rule', href: 'https://www.law.cornell.edu/cfr/text/45/164.524' },
        { label: 'Blocking law', href: 'https://www.law.cornell.edu/uscode/text/42/300jj-52' },
        { label: 'Health Information Privacy Reform Act', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s3097rs/html/BILLS-119s3097rs.htm' },
      ],
    },
    {
      change: '2. An independent body decides who is valid',
      today: 'The network’s operator and the federal health IT office approve networks. Disputes go to a council of members.',
      mine: 'A body that sells no record system vets requesters. Fees stay at cost.',
      bills:
        'None creates such a body. The Cassidy bill would put apps and data brokers under privacy rules like the ones hospitals follow. The Warner and Wyden bill adds security audits.',
      sources: [
        { label: 'Federal rule, 2024', href: 'https://www.govinfo.gov/content/pkg/FR-2024-12-16/html/2024-29163.htm' },
        { label: 'Health Information Privacy Reform Act', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s3097rs/html/BILLS-119s3097rs.htm' },
        { label: 'Warner and Wyden bill', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s5443is/html/BILLS-119s5443is.htm' },
      ],
    },
    {
      change: '3. One reliable way to match a patient',
      today: 'No standard. Each year’s spending law bars work on a national patient number.',
      mine: 'Lift the ban, and test every record system against one matching standard.',
      bills:
        'The MATCH IT Act defines a match rate, sets the patient details to record and pays a Medicare bonus for a 90% match rate. It does not lift the ban.',
      sources: [
        { label: '2026 spending law, section 510', href: 'https://www.govinfo.gov/content/pkg/PLAW-119publ75/html/PLAW-119publ75.htm' },
        { label: 'House MATCH IT Act', href: 'https://www.govinfo.gov/content/pkg/BILLS-119hr2002ih/html/BILLS-119hr2002ih.htm' },
        { label: 'Senate MATCH IT Act', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s5246is/html/BILLS-119s5246is.htm' },
      ],
    },
  ];

  readonly gaps: Topic[] = [
    {
      title: 'Images',
      points: [
        'The required data includes the written report on a scan, not the scan itself.',
        'A federal notice in January 2026 said patients "are left to carry around physical media (e.g., CDs and DVDs)" from provider to provider.',
      ],
      sources: [
        {
          label: 'Federal notice, 2026',
          href: 'https://www.govinfo.gov/content/pkg/FR-2026-01-30/pdf/2026-01866.pdf',
        },
        { label: 'Required data set', href: 'https://healthit.gov/wp-content/uploads/2025/03/USCDI-Version-3-October-2022-Errata-Final.pdf' },
      ],
    },
    {
      title: 'Claims and prices',
      points: [
        'The required data names your insurance coverage, but not what was billed or paid.',
        'A separate rule makes many insurers open their own connections, mostly by January 2027.',
      ],
      sources: [
        { label: 'Required data set', href: 'https://healthit.gov/wp-content/uploads/2025/03/USCDI-Version-3-October-2022-Errata-Final.pdf' },
        {
          label: 'Medicare, insurer rule',
          href: 'https://www.cms.gov/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f',
        },
      ],
    },
    {
      title: 'The whole record',
      points: [
        'Certified systems must be able to export all of one patient’s records.',
        'But each maker picks its own format for that file.',
      ],
      sources: [
        {
          label: 'Federal health IT office, 2026',
          href: 'https://www.healthit.gov/test-method/electronic-health-information-export',
        },
      ],
    },
    {
      title: 'The places that were left out',
      // Bar lengths are the percentages themselves.
      bars: {
        caption: 'Hospitals that routinely did all four parts of exchange, 2025',
        rows: [
          { label: 'Rural', value: '40%', percent: 40, tone: 'warn' },
          { label: 'All hospitals', value: '48%', percent: 48, tone: 'plain' },
          { label: 'Urban', value: '54%', percent: 54, tone: 'good' },
        ],
      },
      points: [
        'Nursing homes and psychiatric hospitals were not eligible for the federal payments that moved hospitals to electronic records.',
        'In 2024, 19% of mental health and substance use treatment centers took part in a health information exchange.',
        'Among hospitals, 40% of rural ones routinely did all four parts of exchange in 2025, against 54% of urban ones.',
      ],
      sources: [
        {
          label: 'Federal health IT office, 2017',
          href: 'https://www.healthit.gov/sites/default/files/electronic-health-record-adoption-and-interoperability-among-u.s.-skilled-nursing-facilities-in-2016.pdf',
        },
        {
          label: 'MACPAC, 2022',
          href: 'https://www.macpac.gov/wp-content/uploads/2022/06/Chapter-4-Encouraging-Health-Information-Technology-Adoption-in-Behavioral-Health.pdf',
        },
        {
          label: '2024 survey',
          href: 'https://healthit.gov/data/data-briefs/electronic-health-record-adoption-and-exchange-capabilities-among-substance-use-and-mental-health-treatment-facilities-2024/',
        },
        { label: 'hospitals, 2025', href: 'https://healthit.gov/data/data-briefs/interoperable-exchange-of-patient-health-information-among-u-s-hospitals-2025/' },
      ],
    },
  ];

  readonly open: Topic[] = [
    {
      title: 'Both sides of the gate have a case',
      points: [
        'In 2024 Epic stopped answering requests from some customers of a startup, Particle Health.',
        'An older network, Carequality, reviewed the dispute and put obligations on both sides.',
        'It suspended two of those customers for requests that were not for treatment, at least in some cases, and Epic agreed to write clear, objective criteria for when it refuses.',
        'Particle sued Epic. In September 2025 a judge dismissed five of its nine claims and let its monopoly claims go forward.',
        'An independent body would have to make these calls, and I have not said how.',
      ],
      sources: [
        {
          label: 'Carequality, 2024',
          href: 'https://carequality.org/statement-regarding-conclusion-of-implementer-disputes/',
        },
        {
          label: 'Healthcare Dive, 2025',
          href: 'https://www.healthcaredive.com/news/epic-particle-health-antitrust-suit-moves-forward/759518/',
        },
      ],
    },
    {
      title: 'Abuse',
      points: [
        'Checking who is asking has a real reason.',
        'In January 2026 Epic, the health IT provider OCHIN and three health systems sued a network, Health Gorilla, and several companies that connected through it.',
        'They say nearly 300,000 records were taken under false claims of treatment and marketed to lawyers.',
        'One company admitted requesting records as treatment and passing them to law firms, and agreed to a permanent ban from requesting records on both networks. It neither admitted nor denied the rest.',
        'Health Gorilla calls the suit "an attack on interoperability," the trade’s word for record sharing. I have found no ruling on its request to end the case.',
        'More kinds of request that must be answered means more to abuse, so this proposal needs audits and penalties I have not designed.',
        'A September 2026 bill from Senators Mark Warner of Virginia and Ron Wyden of Oregon would set required security standards and audits for health data.',
      ],
      sources: [
        { label: 'Warner and Wyden bill, 2026', href: 'https://www.govinfo.gov/content/pkg/BILLS-119s5443is/html/BILLS-119s5443is.htm' },
        {
          label: 'TechTarget, 2026',
          href: 'https://www.techtarget.com/searchhealthit/feature/Epic-v-Health-Gorilla-The-legal-battle-and-its-implications-explained',
        },
        {
          label: 'Court filing, 2026',
          href: 'https://storage.courtlistener.com/recap/gov.uscourts.cacd.1002323/gov.uscourts.cacd.1002323.75.0.pdf',
        },
        {
          label: 'Health Gorilla’s filing',
          href: 'https://storage.courtlistener.com/recap/gov.uscourts.cacd.1002323/gov.uscourts.cacd.1002323.56.1.pdf',
        },
      ],
    },
    {
      title: 'Insurers',
      points: [
        'Requiring an answer to payment requests gives insurers more of your record than they can demand on the network today.',
        'I say the answer should be limited to what the claim needs.',
        'I have not said who checks that, or what stops an insurer from using it to deny care.',
      ],
      sources: [],
    },
    {
      title: 'Liability and opting out',
      points: [
        'I have not said who is liable when a required answer is misused.',
        'I have not said whether a patient can opt out of sharing.',
        'Senator Ron Wyden of Oregon has pressed this point. In December 2025 he asked ten makers of record systems to let patients see and control who opens their records.',
        'A duty to answer and a patient’s control over who sees the record pull against each other. I have not settled that.',
      ],
      sources: [
        {
          label: 'Senator Wyden, December 2025',
          href: 'https://www.finance.senate.gov/ranking-members-news/wyden-calls-on-health-tech-companies-to-add-privacy-features-letting-patients-view-and-control-access-to-their-medical-records',
        },
      ],
    },
    {
      title: 'Privacy laws that hold data back on purpose',
      points: [
        'Substance use treatment records need the patient’s consent before they are shared, even for treatment.',
        'Some states add their own rules, as New York does for HIV records.',
        'A duty to answer has to leave room for these.',
      ],
      sources: [
        { label: 'Federal rule on consent', href: 'https://www.law.cornell.edu/cfr/text/42/2.31' },
        { label: 'New York law', href: 'https://www.nysenate.gov/legislation/laws/PBH/2782' },
      ],
    },
    {
      title: 'Who the independent body is, and who pays for it',
      points: [
        'The network is run today by a group called The Sequoia Project under a federal contract.',
        'I have not said whether the body is that group, a federal office or something new.',
        'And a body that approves a bad actor shares the blame for what follows.',
      ],
      sources: [{ label: 'Federal health IT office', href: 'https://healthit.gov/policy/tefca/' }],
    },
    {
      title: 'The cost to small providers',
      points: [
        'Rural and small hospitals already trail on exchange.',
        'A requirement on every provider lands hardest on them, and on the nursing homes and mental health centers that never got federal money for record systems.',
        'They would need money or time, and I have not said how much.',
      ],
      sources: [HOSPITALS_2025],
    },
    {
      title: 'A patient number',
      points: [
        'The ban on a national patient number has stood since 1998, so lifting it is a fight I have not thought through.',
        'A matching standard may be the realistic path.',
      ],
      sources: [],
    },
    {
      title: 'Washington is heading the other way',
      points: [
        'Medicare’s own effort on record sharing is "a voluntary blueprint" and "not intended to create new regulatory burdens."',
        'An October 2026 rule removed 14 of the 60 requirements for certifying a record system and left changes to the blocking rules undecided.',
      ],
      sources: [
        {
          label: 'Medicare, 2026',
          href: 'https://www.cms.gov/initiatives/health-technology-ecosystem/overview/interoperability-framework',
        },
        {
          label: 'Federal health IT office, October 2026',
          href: 'https://healthit.gov/wp-content/uploads/2026/10/HTI-5_Final_Rule_info-session_10_29-2026_508.pdf',
        },
      ],
    },
  ];
}
