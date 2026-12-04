import { exampleHouseholds, examplePrivateRate } from 'oregon-uhp-explainer/households';

/**
 * The explainer's twelve example households, imported from the
 * oregon-uhp-explainer package so the opinion page always shows the same rows,
 * costs today and Model 1 to 5 contributions as the explainer's table. Do not
 * copy the figures here: bump the package instead.
 *
 * The households are the explainer project's choice. Costs today are report
 * Tables R11 to R14 and the scenarios memo's Figures AS5, AS14 and AS15, plus
 * one sum of the project's own from Figure AS16; wages come from the technical
 * memo's Figures TFR4Fb and TFR4Fc. Each row's `sourceLabel` names its source.
 */

/**
 * The payroll rate the private-employer rows use for the worker credit: 9% of
 * wages, what the employer payments in the board's Table R12 work out to for
 * an employer with an $8.5 million payroll.
 */
export const BOARD_PRIVATE_RATE = examplePrivateRate;

/** Each example with its yearly household contribution under Models 1 to 5. */
export const HOUSEHOLD_ROWS = exampleHouseholds.map((h) => ({
  who: h.who,
  detail: h.detail,
  size: h.size,
  income: h.income,
  wages: h.wages,
  employer: h.employer,
  now: h.now,
  source: h.sourceLabel,
  models: [...h.contributions],
}));
