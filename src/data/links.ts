// Internal links between service pages, guides and calculators (paths only; titles come from GUIDES in site.ts).
const g = (slug: string) => `/guides/${slug}/`;

export const SERVICE_GUIDES: Record<string, string[]> = {
  '/income-tax-return-filing-chennai/': [g('documents-for-itr-filing-salaried-pensioners'), g('advance-tax-due-dates-interest'), g('rental-income-tax-let-out-property'), g('income-tax-notice-first-steps'), g('schedule-fa-foreign-assets-itr-fast-ds'), g('missed-31-december-itr-deadline-ay-2026-27'), g('rent-mismatch-ais-itr-landlord-alert'), g('updated-return-itr-u-time-limit-additional-tax')],
  '/income-tax-appeal-chennai/': [g('income-tax-notice-first-steps'), g('income-tax-notice-land-property-purchase'), g('capital-gains-exemption-new-house-cgas')],
  '/income-tax-notice-reply-chennai/': [g('income-tax-notice-land-property-purchase'), g('income-tax-notice-first-steps'), g('advance-tax-due-dates-interest'), g('rent-mismatch-ais-itr-landlord-alert'), g('missed-31-december-itr-deadline-ay-2026-27')],
  '/capital-gains-tax-property-sale/': [g('capital-gains-exemption-new-house-cgas'), g('nri-selling-property-chennai-tds-lower-certificate'), g('tds-on-property-purchase-50-lakh-step-by-step')],
  '/nri-taxation-itr-chennai/': [g('nri-selling-property-chennai-tds-lower-certificate'), g('buying-property-from-nri-tds-tan-rates'), g('schedule-fa-foreign-assets-itr-fast-ds')],
  '/tds-on-property-purchase-26qb/': [g('tds-on-property-purchase-50-lakh-step-by-step'), g('late-tds-on-property-interest-late-fee'), g('correct-mistake-tds-on-property-form-141-26qb'), g('joint-buyers-sellers-tds-on-property'), g('tds-property-seller-no-pan-inoperative-pan'), g('buying-property-from-nri-tds-tan-rates')],
  '/nri-property-sale-tds-lower-tds-certificate/': [g('nri-selling-property-chennai-tds-lower-certificate'), g('buying-property-from-nri-tds-tan-rates'), g('capital-gains-exemption-new-house-cgas')],
  '/tds-return-filing/': [g('late-tds-on-property-interest-late-fee'), g('tds-property-seller-no-pan-inoperative-pan')],
  '/gst-registration-chennai/': [g('gst-registration-documents-process')],
  '/gst-return-filing/': [g('gstr-9-annual-return-who-files-due-date'), g('gst-registration-cancellation-revocation')],
  '/gst-notice-reply/': [g('gst-registration-cancellation-revocation'), g('gstr-9-annual-return-who-files-due-date')],
  '/tax-audit/': [g('tax-audit-who-needs-it-what-to-prepare'), g('advance-tax-due-dates-interest'), g('msme-45-days-payment-rule-43bh')],
  '/statutory-audit/': [g('tax-audit-who-needs-it-what-to-prepare')],
  '/accounting-bookkeeping/': [g('gstr-9-annual-return-who-files-due-date'), g('tax-audit-who-needs-it-what-to-prepare'), g('msme-45-days-payment-rule-43bh')],
};

export const TOOL_GUIDES: Record<string, string[]> = {
  sec194ia: [g('tds-on-property-purchase-50-lakh-step-by-step'), g('joint-buyers-sellers-tds-on-property'), g('tds-property-seller-no-pan-inoperative-pan'), g('buying-property-from-nri-tds-tan-rates')],
  stampduty: [g('tds-on-property-purchase-50-lakh-step-by-step')],
  tdslate: [g('late-tds-on-property-interest-late-fee')],
  sec195: [g('buying-property-from-nri-tds-tan-rates'), g('nri-selling-property-chennai-tds-lower-certificate')],
  nrirepat: [g('nri-selling-property-chennai-tds-lower-certificate')],
  capgains: [g('capital-gains-exemption-new-house-cgas'), g('nri-selling-property-chennai-tds-lower-certificate')],
  sec54ec: [g('capital-gains-exemption-new-house-cgas')],
  cgreinvest: [g('capital-gains-exemption-new-house-cgas')],
  hp: [g('rental-income-tax-let-out-property'), g('rent-mismatch-ais-itr-landlord-alert')],
  rentreceipt: [g('rental-income-tax-let-out-property')],
  advtax: [g('advance-tax-due-dates-interest')],
  it: [g('documents-for-itr-filing-salaried-pensioners'), g('advance-tax-due-dates-interest')],
  hra: [g('documents-for-itr-filing-salaried-pensioners')],
  gstr9: [g('gstr-9-annual-return-who-files-due-date')],
  regst: [g('gst-registration-documents-process')],
  gst: [g('gst-registration-documents-process')],
  audit: [g('tax-audit-who-needs-it-what-to-prepare')],
  penalty: [g('income-tax-notice-first-steps')],
  schedfa: [g('schedule-fa-foreign-assets-itr-fast-ds')],
  itru: [g('updated-return-itr-u-time-limit-additional-tax'), g('missed-31-december-itr-deadline-ay-2026-27')],
  gstrlf: [g('gst-registration-cancellation-revocation')],
  ptax: [g('professional-tax-chennai-rates-due-dates')],
};

// Guides that share a service page with this guide, most shared first (used as "Related guides" on guide pages).
export function relatedGuides(path: string, max = 3): string[] {
  const score = new Map<string, number>();
  for (const list of Object.values(SERVICE_GUIDES)) {
    if (!list.includes(path)) continue;
    for (const h of list) if (h !== path) score.set(h, (score.get(h) ?? 0) + 1);
  }
  return [...score.entries()].sort((a, b) => b[1] - a[1]).slice(0, max).map(([h]) => h);
}

// Guides shown in the site footer on every page.
export const FOOTER_GUIDES = [
  g('tds-on-property-purchase-50-lakh-step-by-step'),
  g('nri-selling-property-chennai-tds-lower-certificate'),
  g('documents-for-itr-filing-salaried-pensioners'),
  g('capital-gains-exemption-new-house-cgas'),
  g('advance-tax-due-dates-interest'),
  g('income-tax-notice-first-steps'),
];
