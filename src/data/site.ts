// Single source of truth for name, address and phone (NAP).
// These strings must match the Google Business Profile exactly.

export const SITE_URL = 'https://casaabdulrahim.in';
// Google Analytics 4 measurement ID. Empty = analytics and the consent banner are off.
export const GA_ID = 'G-B8SKQ9HHPZ';

export const REVIEWED_ISO = '2026-10-29';
export const REVIEWED_TEXT = '29 October 2026';

export const NAP = {
  name: 'CA S. A. Abdul Rahim',
  person: 'S. A. Abdul Rahim',
  designation: 'Chartered Accountant',
  street: '14/2, 15th Cross Street, Shastri Nagar',
  locality: 'Adyar',
  city: 'Chennai',
  region: 'Tamil Nadu',
  regionCode: 'TN',
  postcode: '600020',
  country: 'IN',
  // Exact display string used on every page
  addressLine: '14/2, 15th Cross Street, Shastri Nagar, Adyar, Chennai, Tamil Nadu 600020',
  phone: '099402 78603',
  phoneTel: '+919940278603',
  phone2: '07397 283 223',
  phone2Tel: '+917397283223',
  phone3: '094440 78603',
  phone3Tel: '+919444078603',
  whatsapp: '+91 99402 78603',
  email: 'enquiry@casaabdulrahim.in',
  whatsappLink: 'https://wa.me/919940278603?text=' + encodeURIComponent('Hello, I would like information about'),
  lat: 13.0003461,
  lng: 80.2571196,
  mapsUrl: 'https://www.google.com/maps/place/?cid=16323173430388216385',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=CA+S.+A.+Abdul+Rahim%2C+Shastri+Nagar%2C+Adyar%2C+Chennai&destination_place_id=ChIJaRjomLBnUjoRQVJiRcCPh-I',
  mapEmbed: 'https://www.google.com/maps?q=13.0003461,80.2571196&z=16&output=embed',
  gbpUrl: 'https://g.page/r/CUFSYkXAj4fiEBM',
  linkedin: 'https://www.linkedin.com/in/casaabdulrahim',
  blog: 'https://casaabdulrahim-notes.blogspot.com/',
  facebook: 'https://www.facebook.com/profile.php?id=61596088802908',
  sulekha: 'https://www.sulekha.com/ca-s-a-abdul-rahim-adyar-chennai-contact-address',
  taxguru: 'https://taxguru.in/author/enquiry_8603/',
  preferredSource: 'https://www.google.com/preferences/favorites?q=casaabdulrahim.in',
  justdial: 'https://www.justdial.com/Chennai/CA-S-A-Abdul-Rahim-Adyar/044PXX44-XX44-251124215307-Z8R6_BZDET',
  taxguruArticle: 'https://taxguru.in/income-tax/tds-property-purchase-1-april-2026-changed-form-141-replaced-form-26qb.html',
  foundingDate: '1985-04-12',
  sinceYear: 1985,
  languages: ['Tamil', 'English', 'Hindi'],
  hoursText: 'Monday to Saturday, 8:00 am to 8:00 pm. Sunday closed.',
};

export const AREAS = [
  'Adyar', 'Indira Nagar', 'Gandhi Nagar', 'Kasturba Nagar', 'Shastri Nagar', 'Kotturpuram',
  'Besant Nagar', 'Thiruvanmiyur', 'Kottivakkam', 'Mylapore', 'Mandaveli', 'R.A. Puram',
  'Teynampet', 'Taramani', 'Alwarpet', 'Velachery', 'Guindy', 'Saidapet', 'T. Nagar', 'Nungambakkam',
];

export interface ServiceLink { href: string; label: string; group: string; blurb: string }

export const SERVICES: ServiceLink[] = [
  { group: 'Income tax', href: '/income-tax-return-filing-chennai/', label: 'Income tax return (ITR) filing', blurb: 'Salaried, pensioners, senior citizens, business, professionals, rental income and refunds.' },
  { group: 'Income tax', href: '/income-tax-notice-reply-chennai/', label: 'Income tax notice reply', blurb: 'Replies to notices, intimations and demands, rectification and updated returns.' },
  { group: 'Income tax', href: '/income-tax-appeal-chennai/', label: 'Income tax appeal (CIT(A), Form 35)', blurb: 'Appeals against assessment, penalty and TDS orders before CIT(A), stay of demand.' },
  { group: 'Income tax', href: '/capital-gains-tax-property-sale/', label: 'Capital gains on property sale', blurb: 'Tax on sale of a house, flat or land, exemptions and reporting.' },
  { group: 'Income tax', href: '/nri-taxation-itr-chennai/', label: 'NRI income tax and ITR', blurb: 'Residential status, Indian income of NRIs and return filing.' },
  { group: 'TDS', href: '/tds-on-property-purchase-26qb/', label: 'TDS on property purchase (Form 141, earlier 26QB)', blurb: 'TDS when you buy a property of Rs 50 lakh or more, including from an NRI.' },
  { group: 'TDS', href: '/nri-property-sale-tds-lower-tds-certificate/', label: 'NRI property sale and lower TDS certificate', blurb: 'TDS on sale by an NRI, lower or nil TDS certificate, repatriation basics.' },
  { group: 'TDS', href: '/tds-return-filing/', label: 'TDS return filing', blurb: 'Quarterly TDS statements, TDS certificates and TRACES defaults.' },
  { group: 'GST', href: '/gst-registration-chennai/', label: 'GST registration', blurb: 'Who needs it, documents and the steps on the GST portal.' },
  { group: 'GST', href: '/gst-return-filing/', label: 'GST return filing', blurb: 'GSTR-1, GSTR-3B, annual returns and input tax credit reconciliation.' },
  { group: 'GST', href: '/gst-notice-reply/', label: 'GST notice reply', blurb: 'Replies to GST notices, scrutiny, assessments and audits.' },
  { group: 'Audit and accounts', href: '/tax-audit/', label: 'Tax audit', blurb: 'Who needs a tax audit and what to prepare.' },
  { group: 'Audit and accounts', href: '/statutory-audit/', label: 'Statutory audit of companies', blurb: 'Audit of private limited companies under the Companies Act, 2013.' },
  { group: 'Audit and accounts', href: '/accounting-bookkeeping/', label: 'Accounting and bookkeeping', blurb: 'Monthly accounts in Tally, bank reconciliation and year-end closing.' },
  { group: 'Registrations', href: '/company-llp-registration-chennai/', label: 'Company, LLP and partnership registration', blurb: 'Private limited company, LLP and partnership firm registration, ROC compliance.' },
  { group: 'Registrations', href: '/trust-ngo-12a-80g-registration/', label: 'Trust and NGO registration, 12A and 80G', blurb: 'Trust and society registration, income-tax registration, ITR-7 and audit.' },
  { group: 'Registrations', href: '/udyam-msme-registration/', label: 'Udyam (MSME) registration', blurb: 'Udyam registration for micro, small and medium enterprises.' },
];

export const GUIDES = [
  { href: '/guides/documents-for-itr-filing-salaried-pensioners/', title: 'Documents needed for ITR filing (salaried and pensioners)', published: '2026-10-29' },
  { href: '/guides/tds-on-property-purchase-50-lakh-step-by-step/', title: 'TDS when you buy a property worth Rs 50 lakh or more: step by step', published: '2026-10-29' },
  { href: '/guides/nri-selling-property-chennai-tds-lower-certificate/', title: 'NRI selling property in Chennai: TDS and lower TDS certificate', published: '2026-10-29' },
  { href: '/guides/gst-registration-documents-process/', title: 'GST registration documents and process', published: '2026-10-29' },
  { href: '/guides/income-tax-notice-first-steps/', title: 'Received an income tax notice: first steps', published: '2026-10-29' },
  { href: '/guides/tax-audit-who-needs-it-what-to-prepare/', title: 'Tax audit: who needs it and what to prepare', published: '2026-10-29' },
  { href: '/guides/late-tds-on-property-interest-late-fee/', title: 'Late TDS on property purchase: interest, late fee and what to do', published: '2026-10-29' },
  { href: '/guides/correct-mistake-tds-on-property-form-141-26qb/', title: 'Correcting a mistake in TDS on property (Form 141 or Form 26QB)', published: '2026-10-29' },
  { href: '/guides/joint-buyers-sellers-tds-on-property/', title: 'TDS on property with joint buyers or joint sellers', published: '2026-10-29' },
  { href: '/guides/advance-tax-due-dates-interest/', title: 'Advance tax: due dates, who must pay, and interest', published: '2026-10-29' },
  { href: '/guides/gstr-9-annual-return-who-files-due-date/', title: 'GSTR-9 annual return: who files, due date and what to check', published: '2026-10-29' },
  { href: '/guides/capital-gains-exemption-new-house-cgas/', title: 'Capital gains on a house sale: new house exemption and CGAS', published: '2026-10-29' },
  { href: '/guides/rental-income-tax-let-out-property/', title: 'Tax on rental income from a let-out house', published: '2026-10-29' },
  { href: '/guides/tds-property-seller-no-pan-inoperative-pan/', title: 'TDS on property when the seller has no PAN or an inoperative PAN', published: '2026-10-29' },
  { href: '/guides/buying-property-from-nri-tds-tan-rates/', title: 'TDS on property purchase from an NRI: rates, surcharge, TAN and payment', published: '2026-10-29' },
  { href: '/guides/income-tax-notice-land-property-purchase/', title: 'Income tax notice for land or property purchase: what to do', published: '2026-11-01' },
  { href: '/guides/professional-tax-chennai-rates-due-dates/', title: 'Professional tax in Chennai: rates, due dates and how to pay', published: '2026-11-01' },
  { href: '/guides/msme-45-days-payment-rule-43bh/', title: 'MSME 45 days payment rule: section 43B(h) and section 37(2)(g)', published: '2026-11-20' },
  { href: '/guides/schedule-fa-foreign-assets-itr-fast-ds/', title: 'Schedule FA reporting of foreign assets in the ITR, and FAST-DS 2026', published: '2026-12-16' },
  { href: '/guides/updated-return-itr-u-time-limit-additional-tax/', title: 'Updated return (ITR-U): time limit, additional tax and who can file', published: '2026-12-23' },
  { href: '/guides/rent-mismatch-ais-itr-landlord-alert/', title: 'Rent mismatch between AIS and ITR: what a landlord should do', published: '2026-12-25' },
  { href: '/guides/missed-31-december-itr-deadline-ay-2026-27/', title: 'Missed the 31 December ITR deadline: options for AY 2026-27', published: '2026-12-25' },
  { href: '/guides/gst-registration-cancellation-revocation/', title: 'GST registration cancellation and revocation: time limits and steps', published: '2026-12-25' },
];

// Official sources used across pages
export const SRC = {
  faGuide: { href: 'https://www.incometax.gov.in/iec/foportal/sites/default/files/2026-03/Step%20by%20Step%20Guide%20FA%20FSI.pdf', label: 'Step-by-step guide to Schedules FSI, TR and FA, incometax.gov.in' },
  fastDsFaq: { href: 'https://www.incometax.gov.in/iec/foportal/newdownloads/form1/of%20fast-ds-faq', label: 'FAQs on FAST-DS, 2026, incometax.gov.in' },
  fastDsRules: { href: 'https://www.incometax.gov.in/iec/foportal/sites/default/files/2026-08/Notification%20114.pdf', label: 'Notification No. 114/2026: Foreign Assets of Small Taxpayers Disclosure Scheme Rules, 2026' },
  belatedFaq: { href: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/income-tax-returns', label: 'Income tax return FAQs, incometax.gov.in' },
  sec139: { href: 'https://incometaxindia.gov.in/w/section-139-93', label: 'Section 139 of the Income-tax Act, 1961, incometaxindia.gov.in' },
  sec234i: { href: 'https://wm.incometaxindia.gov.in/web/guest/w/section-234i', label: 'Section 234-I of the Income-tax Act, 1961, incometaxindia.gov.in' },
  circular11: { href: 'https://www.incometaxindia.gov.in/documents/20117/6507196/Circular-11-2024.pdf/109bc7d7-0c3a-c84e-3805-c74eecb35693', label: 'CBDT Circular No. 11/2024: condonation of delay for refund and loss claims' },
  condonation: { href: 'https://www.incometax.gov.in/iec/foportal/help/raise-e-filing-service-requests-faq', label: 'Filing of ITR after condonation of delay, FAQ, incometax.gov.in' },
  aisFaq: { href: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/ais-annual-information-statement', label: 'Annual Information Statement (AIS) FAQs, incometax.gov.in' },
  gstRule20: { href: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule20_v1.00.html', label: 'Rule 20, CGST Rules, 2017, cbic.gov.in' },
  gstRule23: { href: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule23_v1.00.html', label: 'Rule 23, CGST Rules, 2017, cbic.gov.in' },
  gstRevocation: { href: 'https://tutorial.gst.gov.in/userguide/registration/Revocation_of_Cancelled_Registration.htm', label: 'Revocation of cancelled registration, manual, gst.gov.in' },
  gstSuoMoto: { href: 'https://tutorial.gst.gov.in/userguide/registration/Suo_Moto_Cancellation.htm', label: 'Cancellation by the tax official, FAQs, gst.gov.in' },
  gstr10Faq: { href: 'https://tutorial.gst.gov.in/userguide/returns/FAQs_GSTR-10.htm', label: 'Form GSTR-10 FAQs, gst.gov.in' },
  sec140b: { href: 'https://incometaxindia.gov.in/w/section-140b-5', label: 'Section 140B of the Income-tax Act, 1961, incometaxindia.gov.in' },
  sec263: { href: 'https://incometaxindia.gov.in/w/section-263-74', label: 'Section 263 of the Income-tax Act, 2025, incometaxindia.gov.in' },
  sec267: { href: 'https://incometaxindia.gov.in/w/section-267-74', label: 'Section 267 of the Income-tax Act, 2025, incometaxindia.gov.in' },
  itPortal: { href: 'https://www.incometax.gov.in/', label: 'Income Tax Department e-filing portal (incometax.gov.in)' },
  itIndia: { href: 'https://www.incometaxindia.gov.in/', label: 'Income Tax Department (incometaxindia.gov.in)' },
  form141: { href: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/form-141-faqs', label: 'FAQs on Form 141, incometax.gov.in' },
  itForms2026: { href: 'https://www.incometaxindia.gov.in/faqs-and-guidance-notes-on-forms-as-per-income-tax-rules-2026', label: 'FAQs and guidance notes on forms under the Income-tax Rules, 2026' },
  itForms: { href: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/income-tax-forms', label: 'Income-tax forms, incometax.gov.in' },
  traces: { href: 'https://www.tdscpc.gov.in/', label: 'TRACES (TDS Reconciliation Analysis and Correction Enabling System)' },
  gst: { href: 'https://www.gst.gov.in/', label: 'GST portal (gst.gov.in)' },
  gstReg: { href: 'https://reg.gst.gov.in/registration/', label: 'GST registration, gst.gov.in' },
  cbic: { href: 'https://cbic-gst.gov.in/', label: 'CBIC GST (cbic-gst.gov.in)' },
  mca: { href: 'https://www.mca.gov.in/', label: 'Ministry of Corporate Affairs (mca.gov.in)' },
  udyam: { href: 'https://udyamregistration.gov.in/', label: 'Udyam Registration portal (udyamregistration.gov.in)' },
  msmed: { href: 'https://samadhaan.msme.gov.in/WriteReadData/DocumentFile/MSMED2006act.pdf', label: 'Micro, Small and Medium Enterprises Development Act, 2006 (msme.gov.in)' },
  gcc: { href: 'https://chennaicorporation.gov.in/', label: 'Greater Chennai Corporation (chennaicorporation.gov.in)' },
  tnreginet: { href: 'https://tnreginet.gov.in/', label: 'Registration Department, Tamil Nadu (tnreginet.gov.in)' },
  rbi: { href: 'https://www.rbi.org.in/', label: 'Reserve Bank of India (rbi.org.in)' },
  icai: { href: 'https://www.icai.org/', label: 'Institute of Chartered Accountants of India (icai.org)' },
};

// Calculators shown beside each service page (keys from src/data/tools.json)
export const SERVICE_TOOLS: Record<string, string[]> = {
  '/income-tax-return-filing-chennai/': ['it', 'optimizer', 'hra', 'itrpicker', 'advtax', 'sec87a'],
  '/income-tax-appeal-chennai/': ['penalty', 'sec270a', 'sec244a', 'ais'],
  '/income-tax-notice-reply-chennai/': ['penalty', 'sec270a', 'sec234f', 'ais', 'sec244a', 'revtax'],
  '/capital-gains-tax-property-sale/': ['capgains', 'cii', 'sec54ec', 'sec50c', 'cgreinvest', 'sec54b'],
  '/nri-taxation-itr-chennai/': ['nri', 'dtaa', 'ftc', 'nrirepat', 'sec195', 'schedfa'],
  '/tds-on-property-purchase-26qb/': ['sec194ia', 'stampduty', 'sec50c', 'tdslate'],
  '/nri-property-sale-tds-lower-tds-certificate/': ['sec195', 'nrirepat', 'capgains', 'sec54ec'],
  '/tds-return-filing/': ['tds', 'tdslate', 'sec192', 'form16', 'tcs', 'panaadhaar'],
  '/gst-registration-chennai/': ['gst', 'regst', 'gstcomp', 'hsn', 'invoice'],
  '/gst-return-filing/': ['gstr9', 'gstint', 'qrmp', 'gst2b', 'gstrlf', 'rcm'],
  '/gst-notice-reply/': ['gstint', 'gstrlf', 'gstrefund', 'rcm', 'gst2b'],
  '/tax-audit/': ['audit', 'presumptive', 'p44ada', 'sec43bh', 'sec40a', 'depreciation'],
  '/statutory-audit/': ['depreciation', 'mat', 'audit', 'sec43b'],
  '/accounting-bookkeeping/': ['depreciation', 'sec43bh', 'invoice', 'bonus', 'esi'],
  '/company-llp-registration-chennai/': ['partner', 'depreciation', 'corp115', 'sec79'],
  '/trust-ngo-12a-80g-registration/': ['trustreg', 'trustapp', 'sec80g'],
  '/udyam-msme-registration/': ['udyam', 'sec43bh', 'presumptive'],
};
