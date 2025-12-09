// Footer content variations
import { selectVariation } from './hash';

const FOOTER_TAGLINES = [
  'Connecting Americans to essential services', 'Your trusted phone program partner',
  'Bridging the digital divide nationwide', 'Empowering communication access',
  'Free phones for qualifying Americans', 'Your gateway to connectivity',
  'Serving communities across America', 'Trusted wireless assistance',
  'Connecting families nationwide', 'Your communication solution',
  'Reliable phone program services', 'Empowering digital access',
  'Free service for those in need', 'Your connectivity partner',
  'Serving America since day one', 'Trusted phone assistance',
  'Connecting communities together', 'Your wireless solution',
  'Reliable assistance programs', 'Empowering families nationwide',
  'Free phones, real connections', 'Your service provider',
  'Serving those who qualify', 'Trusted connectivity partner',
  'Connecting lives daily', 'Your phone program choice',
  'Reliable wireless services', 'Empowering communication',
  'Free service, genuine care', 'Your trusted provider',
  'Serving communities daily', 'Trusted assistance partner',
  'Connecting America together', 'Your connectivity choice',
  'Reliable phone assistance', 'Empowering access nationwide',
  'Free phones, lasting impact', 'Your service solution',
  'Serving families nationwide', 'Trusted wireless partner',
  'Connecting households daily', 'Your phone solution',
  'Reliable program services', 'Empowering digital lives',
  'Free service, real support', 'Your assistance provider',
  'Serving America together', 'Trusted phone services',
  'Connecting communities nationwide', 'Your wireless provider',
  'Reliable assistance services', 'Empowering connectivity'
];

const COPYRIGHT_TEXTS = [
  '© {year} {domain}. All rights reserved.',
  '© {year} {domain}. All Rights Reserved.',
  'Copyright © {year} {domain}',
  'Copyright {year} {domain}. All rights reserved.',
  '© {domain} {year}. All rights reserved.',
  '{year} © {domain}. All Rights Reserved.',
  'Copyright © {year} by {domain}',
  '© {year} {domain}',
  '{domain} © {year}',
  'All rights reserved © {year} {domain}',
  '© Copyright {year} {domain}',
  '{year} {domain}. All rights reserved.',
  '© {year} - {domain}',
  'Copyright {year} - {domain}',
  '© {domain} - {year}',
  '{domain} Copyright © {year}',
  'All Rights Reserved {year} {domain}',
  '© {year} {domain} - All Rights Reserved',
  'Copyright © {domain} {year}',
  '{year} © Copyright {domain}',
  '© {domain}, {year}',
  'Copyright {domain}, {year}',
  '© {year}, {domain}',
  '{domain} © Copyright {year}',
  'All rights reserved. © {year} {domain}',
  '© {year} {domain}. Rights Reserved.',
  'Copyright © {year}. {domain}',
  '{year} - © {domain}',
  '© {domain} ({year})',
  'Copyright ({year}) {domain}',
  '© {year} by {domain}',
  '{domain} - © {year}',
  'Rights Reserved © {year} {domain}',
  '© Copyright {domain} {year}',
  '{year} {domain} ©',
  '© {domain} • {year}',
  'Copyright • {year} • {domain}',
  '© {year} • {domain}',
  '{domain} © {year} • All Rights Reserved',
  '© {year} {domain} • Rights Reserved',
  'Copyright {year} © {domain}',
  '© {domain} - Copyright {year}',
  '{year} - {domain} ©',
  '© All Rights Reserved {year} {domain}',
  'Copyright - {year} - {domain}',
  '© {year}/{domain}',
  '{domain}/{year} ©',
  '© {year} | {domain}',
  '{domain} | © {year}',
  'Copyright | {year} | {domain}',
  '© {year} {domain} | All Rights Reserved',
  '{domain} | {year} | ©'
];

const DISCLAIMERS = [
  '{domain} is an independent service. We help connect eligible individuals with government phone programs.',
  'This website ({domain}) provides information about government assistance programs. We are not a government agency.',
  '{domain} assists qualifying individuals in accessing free phone programs. Results may vary.',
  'Information on {domain} is for educational purposes. Eligibility requirements apply.',
  '{domain} is a private company helping Americans access government phone benefits.',
  'Services through {domain} are subject to eligibility verification and program availability.',
  '{domain} connects eligible households with government wireless assistance programs.',
  'This site ({domain}) is not affiliated with any government agency. We provide enrollment assistance.',
  '{domain} helps qualifying Americans enroll in free phone programs. Terms and conditions apply.',
  'The information provided by {domain} is general in nature. Individual eligibility varies.',
  '{domain} is an authorized enrollment partner for government phone programs.',
  'Services offered through {domain} require eligibility verification. Not all applicants qualify.',
  '{domain} provides assistance with government phone program enrollment. We are not a government entity.',
  'This website ({domain}) offers information about free phone programs for eligible individuals.',
  '{domain} connects qualifying households with available government phone benefits.',
  'Information on {domain} does not constitute legal or financial advice. Eligibility requirements apply.',
  '{domain} is a private enrollment service for government wireless assistance programs.',
  'Services through {domain} are provided to eligible individuals based on program requirements.',
  '{domain} assists with enrollment in Lifeline and ACP programs. Eligibility verification required.',
  'This site ({domain}) provides enrollment assistance for government phone programs.',
  '{domain} helps connect eligible Americans with free phone and service benefits.',
  'The services offered by {domain} are subject to program availability and eligibility.',
  '{domain} is an independent enrollment partner. We are not a government agency.',
  'Information provided by {domain} is for informational purposes only. Terms apply.',
  '{domain} assists qualifying individuals with government phone program enrollment.',
  'Services on {domain} require eligibility verification. Not everyone will qualify.',
  '{domain} connects eligible households with government wireless programs.',
  'This website ({domain}) is not operated by any government agency.',
  '{domain} provides enrollment support for free government phone programs.',
  'The information on {domain} is subject to change. Eligibility requirements vary.',
  '{domain} helps Americans access government phone assistance programs.',
  'Services through {domain} are available to eligible individuals only.',
  '{domain} is a private company offering enrollment assistance for phone programs.',
  'Information on {domain} should not be considered legal advice. Consult official sources.',
  '{domain} connects qualifying Americans with free phone program benefits.',
  'This site ({domain}) provides information and enrollment assistance for phone programs.',
  '{domain} assists eligible households with government wireless program enrollment.',
  'Services offered by {domain} are subject to program terms and eligibility.',
  '{domain} is an authorized partner helping Americans access phone benefits.',
  'The content on {domain} is for educational purposes. Individual results may vary.',
  '{domain} provides enrollment services for government phone assistance programs.',
  'This website ({domain}) helps connect eligible individuals with free phone programs.',
  '{domain} assists with enrollment in government-supported wireless programs.',
  'Services through {domain} require meeting specific eligibility criteria.',
  '{domain} is a private enrollment service. We are not affiliated with any government agency.',
  'Information provided on {domain} is general in nature. Specific eligibility applies.',
  '{domain} helps qualifying households enroll in free phone programs.',
  'This site ({domain}) offers enrollment assistance for eligible Americans.',
  '{domain} connects individuals with government phone program benefits.',
  'Services on {domain} are available based on program requirements and eligibility.',
  '{domain} provides information and enrollment support for phone assistance programs.',
  '{domain} assists eligible Americans with free government phone enrollment.'
];

// CTA Headlines for footer
const CTA_HEADLINES = [
  'Ready to Get Your Free Phone?', 'Claim Your Free Phone Today', 'Start Your Free Application',
  'Get Connected for Free', 'Your Free Phone Awaits', 'Apply for Free Service Now',
  'Get Your Free Phone Now', 'Free Phone Enrollment Open', 'Qualify for Free Phone',
  'Check Your Eligibility Today', 'Free Phone Program Available', 'Enroll in Free Service',
  'Get Started with Free Phone', 'Apply for Free Phone Today', 'Your Free Service Awaits',
  'Free Phone Benefits Available', 'Start Your Free Enrollment', 'Get Free Phone Service',
  'Apply Now - Its Free', 'Free Phone Waiting for You', 'Check Eligibility Now',
  'Enroll for Free Today', 'Get Your Free Service'
];

// Section titles
const PROGRAMS_SECTION_TITLES = [
  'Programs', 'Our Programs', 'Available Programs', 'Phone Programs', 'Services',
  'Assistance Programs', 'Benefit Programs', 'Free Programs', 'Government Programs'
];

const RESOURCES_SECTION_TITLES = [
  'Resources', 'Helpful Resources', 'Information', 'Learn More', 'Support',
  'Help Center', 'Quick Links', 'Useful Links', 'More Info'
];

const COMPANY_SECTION_TITLES = [
  'Company', 'About Us', 'About', 'Our Company', 'Who We Are',
  'Information', 'Learn More', 'About Our Service', 'Our Mission'
];

const ABOUT_TEXTS = [
  'We help eligible Americans access free government phone programs.',
  'Connecting qualifying families with free phone services.',
  'Your trusted partner for government phone assistance.',
  'Helping Americans stay connected through free programs.',
  'We make free phone enrollment simple and easy.',
  'Dedicated to connecting eligible households.',
  'Your gateway to free phone benefits.',
  'Simplifying access to government phone programs.',
  'Trusted enrollment assistance for free phones.'
];

const TRUST_BADGE_SETS = [
  ['✓ Trusted Service', '★ 4.9 Rating'],
  ['✓ Verified Partner', '★ Top Rated'],
  ['✓ Secure & Safe', '★ 5-Star Service'],
  ['✓ Official Partner', '★ Highly Rated'],
  ['✓ Trusted Provider', '★ Best Rated'],
  ['✓ Verified Service', '★ 4.8 Stars'],
  ['✓ Authorized Partner', '★ Excellent Rating'],
  ['✓ Secure Platform', '★ Premium Service'],
  ['✓ Trusted Enrollment', '★ Top Choice']
];

export interface FooterVariations {
  tagline: string;
  copyright: string;
  disclaimer: string;
  ctaHeadline: string;
  programsSectionTitle: string;
  resourcesSectionTitle: string;
  companySectionTitle: string;
  aboutText: string;
  trustBadgeSet: string[];
}

export function getFooterVariations(domain: string, keyword?: string): FooterVariations {
  const year = new Date().getFullYear().toString();
  const copyrightTemplate = selectVariation(COPYRIGHT_TEXTS, domain, 'copyright');
  const disclaimerTemplate = selectVariation(DISCLAIMERS, domain, 'disclaimer');
  
  return {
    tagline: selectVariation(FOOTER_TAGLINES, domain, 'footer-tagline'),
    copyright: copyrightTemplate.replace('{year}', year).replace('{domain}', domain),
    disclaimer: disclaimerTemplate.replace(/{domain}/g, domain),
    ctaHeadline: selectVariation(CTA_HEADLINES, domain, 'footer-cta-headline'),
    programsSectionTitle: selectVariation(PROGRAMS_SECTION_TITLES, domain, 'footer-programs'),
    resourcesSectionTitle: selectVariation(RESOURCES_SECTION_TITLES, domain, 'footer-resources'),
    companySectionTitle: selectVariation(COMPANY_SECTION_TITLES, domain, 'footer-company'),
    aboutText: selectVariation(ABOUT_TEXTS, domain, 'footer-about'),
    trustBadgeSet: selectVariation(TRUST_BADGE_SETS, domain, 'footer-trust'),
  };
}
