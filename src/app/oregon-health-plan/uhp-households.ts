import { EmployerKind, MODELS, contribution, employerRate } from './uhp-model';

/**
 * A fixed set of example households, run through the same schedules as the
 * calculator so they can be read side by side (and printed, where a calculator
 * cannot work).
 *
 * The households are our choice, but nothing about them is invented. What each
 * pays today is the same amount the explainer's table and calculator use
 * (oregon-uhp-explainer 1.2.1): report Tables R11 to R14, and the board's
 * scenarios memo, Figures AS5, AS14 and AS15. The public-employer family is
 * our sum from Figure AS16: the $1,800 share of premiums plus $500 a person out
 * of pocket. Figure AS14 stops at $375,000; the rows above it keep its last
 * amount. How much of each income is wages comes from the technical memo's
 * Figures TFR4Fb (household of one) and TFR4Fc (household of four).
 */
export interface HouseholdExample {
  who: string;
  detail: string;
  size: number;
  /** Adjusted gross income. */
  income: number;
  /** The part of income that is wages, which is what earns the worker credit. */
  wages: number;
  employer: EmployerKind;
  /** What the household pays for health care today, per year, per `source`. */
  now: number;
  source: 'R11' | 'R12' | 'R13' | 'R14' | 'AS5' | 'AS14' | 'AS15' | 'AS16 (our sum)';
}

/**
 * The payroll rate the board's Table S2 uses for its private employer (an $8.5
 * million payroll, rounded to 9%). It sets the worker credit in the private rows.
 */
export const BOARD_PRIVATE_RATE = 0.09;
/** Cost today of a family of four buying its own plan, Figure AS14 (a silver plan with no subsidy, plus out of pocket). */
const FAMILY_MARKET = 23_400;

export const HOUSEHOLD_EXAMPLES: readonly HouseholdExample[] = [
  {
    who: 'Single worker, private employer',
    detail: '1 person, about the median for one',
    size: 1,
    income: 45_000,
    wages: 42_300,
    employer: 'private',
    now: 2_350,
    source: 'AS5',
  },
  {
    who: 'Single public employee',
    detail: '1 person, school district or other public employer, about the 80th percentile for one',
    size: 1,
    income: 80_000,
    wages: 73_300,
    employer: 'public',
    now: 620,
    source: 'R13',
  },
  {
    who: 'Self-employed, buys own plan',
    detail: '1 person, above the 80th percentile for one',
    size: 1,
    income: 90_000,
    wages: 0,
    employer: 'none',
    now: 6_900,
    source: 'R11',
  },
  {
    who: 'Couple, private employer',
    detail: '2 people, the median for two',
    size: 2,
    income: 85_000,
    wages: 80_000,
    employer: 'private',
    now: 4_700,
    source: 'R12',
  },
  {
    who: 'Retired couple on Medicare',
    detail: '2 people, income not counting Social Security',
    size: 2,
    income: 75_000,
    wages: 0,
    employer: 'none',
    now: 9_600,
    source: 'R14',
  },
  {
    who: 'Family of four, private employer',
    detail: '4 people, below the median for four',
    size: 4,
    income: 70_000,
    wages: 65_000,
    employer: 'private',
    now: 10_600,
    source: 'AS15',
  },
  {
    who: 'Family of four, private employer',
    detail: '4 people, the median for four',
    size: 4,
    income: 110_000,
    wages: 99_000,
    employer: 'private',
    now: 10_600,
    source: 'AS15',
  },
  {
    who: 'Family of four, public employer',
    detail: '4 people, the median for four',
    size: 4,
    income: 110_000,
    wages: 99_000,
    employer: 'public',
    now: 3_800,
    source: 'AS16 (our sum)',
  },
  {
    who: 'Family of four, private employer',
    detail: '4 people, about the 80th percentile for four',
    size: 4,
    income: 220_000,
    wages: 180_000,
    employer: 'private',
    now: 10_600,
    source: 'AS15',
  },
  {
    who: 'Family of four, self-employed',
    detail: '4 people, buying their own plan, between the 80th and 95th percentile',
    size: 4,
    income: 400_000,
    wages: 0,
    employer: 'none',
    now: FAMILY_MARKET,
    source: 'AS14',
  },
  {
    who: 'Family of four, self-employed',
    detail: '4 people, buying their own plan, above the 95th percentile ($500,000)',
    size: 4,
    income: 1_000_000,
    wages: 0,
    employer: 'none',
    now: FAMILY_MARKET,
    source: 'AS14',
  },
  {
    who: 'Family of four, self-employed',
    detail: '4 people, buying their own plan, above the 95th percentile ($500,000)',
    size: 4,
    income: 2_000_000,
    wages: 0,
    employer: 'none',
    now: FAMILY_MARKET,
    source: 'AS14',
  },
];

/** Each example with its yearly household contribution under Models 1 to 5. */
export const HOUSEHOLD_ROWS = HOUSEHOLD_EXAMPLES.map((h) => ({
  ...h,
  models: MODELS.map((m) =>
    contribution(
      m,
      h.income,
      h.wages,
      h.size,
      h.employer === 'private' ? BOARD_PRIVATE_RATE : employerRate(h.employer, m.id),
    ),
  ),
}));
