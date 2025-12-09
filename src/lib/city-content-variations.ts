// City-level content variations
// This file handles city-specific content that varies by city within a site
// For site-level variations, see ./variations/

import { hashString, getCompoundHash, selectVariation } from './variations/hash';

// Re-export page variations for backward compatibility
export { getPageVariations, type PageVariations } from './variations/page-variations';
export { getHeroVariations } from './variations/hero-variations';
export { getFooterVariations } from './variations/footer-variations';
export { getCTAVariations } from './variations/cta-variations';
export { hashString as hashDomain, getCompoundHash };

// ============================================
// CITY-SPECIFIC CONTENT VARIATIONS
// These vary by city within a single site
// ============================================

const CITY_INTROS = [
  'Welcome to our {city} service center',
  'Serving the {city} community',
  '{city} residents can now access',
  'Free phone services in {city}',
  'Connecting {city} families',
  '{city} government phone program',
  'Your {city} phone assistance',
  'Free phones for {city} residents',
  '{city} wireless assistance program',
  'Helping {city} stay connected',
  '{city} free phone enrollment',
  'Phone benefits in {city}',
  '{city} connectivity program',
  'Free service for {city}',
  '{city} phone program center',
  'Wireless benefits in {city}',
  '{city} enrollment center',
  'Free phones available in {city}',
  '{city} assistance program',
  'Connecting {city} to opportunities',
  '{city} Lifeline program',
  'ACP benefits in {city}',
  '{city} free phone service',
  'Phone assistance for {city}',
  '{city} wireless program',
  'Free enrollment in {city}',
  '{city} phone benefits center',
  'Serving {city} since day one',
  '{city} connectivity assistance',
  'Free phones serving {city}',
  '{city} government assistance',
  'Phone program for {city}',
  '{city} free wireless service',
  'Enrollment center in {city}',
  '{city} phone service program',
  'Free benefits for {city}',
  '{city} assistance center',
  'Connecting families in {city}',
  '{city} free phone enrollment center',
  'Wireless service in {city}',
  '{city} phone assistance program',
  'Free phone center for {city}',
  '{city} connectivity service',
  'Phone benefits available in {city}',
  '{city} enrollment assistance',
  'Free service center in {city}',
  '{city} wireless benefits program',
  'Helping {city} residents connect',
  '{city} free phone benefits',
  'Phone program serving {city}',
  '{city} assistance service',
  'Free enrollment center in {city}'
];

const CITY_DESCRIPTIONS = [
  'Get your free government phone in {city}, {state}. Our program helps eligible residents access essential communication services.',
  'Residents of {city}, {state} can now qualify for free phone service. Check your eligibility today.',
  '{city} families can access free phones through government assistance programs. Apply now to get connected.',
  'Free government phone service is available in {city}, {state}. See if you qualify for this valuable benefit.',
  'Connect with family and opportunities in {city}. Our free phone program serves eligible {state} residents.',
  '{city}, {state} residents may qualify for free phone and data service. Start your application today.',
  'Government phone assistance is available to qualifying {city} households. Check eligibility in minutes.',
  'Stay connected in {city} with our free phone program. Eligible {state} residents can apply now.',
  'Free phones and service for {city}, {state} residents. Our program helps families stay connected.',
  '{city} community members can access free communication services. See if you qualify today.',
  'Qualifying residents of {city}, {state} can receive free phones. Apply online in minutes.',
  'Free government phone benefits are available in {city}. Check your eligibility now.',
  '{city} households may qualify for free phone service. Our program serves {state} residents.',
  'Get connected in {city}, {state} with free phone assistance. Apply to see if you qualify.',
  'Free phone program serving {city} and surrounding areas. Eligible residents can apply today.',
  '{city}, {state} free phone enrollment is now available. Check if you qualify for benefits.',
  'Residents of {city} can access free government phone service. Start your application now.',
  'Free phones for qualifying {city}, {state} households. Our program helps you stay connected.',
  '{city} free phone assistance program. See if you meet the eligibility requirements.',
  'Government phone benefits available to {city} residents. Apply online for free service.',
  'Connect with {city} through our free phone program. Eligible {state} residents welcome.',
  'Free phone service in {city}, {state}. Check your eligibility and apply today.',
  '{city} government phone program enrollment. Qualifying residents can get free service.',
  'Stay connected in {city} with free phone benefits. Our program serves eligible families.',
  'Free government phones available in {city}, {state}. Apply now to get connected.',
  '{city} residents can qualify for free phone and data. Check eligibility in minutes.',
  'Government assistance phone program in {city}. Eligible {state} residents can apply.',
  'Free phone benefits for {city}, {state} families. See if you qualify today.',
  '{city} free phone enrollment center. Our program helps residents access communication.',
  'Qualifying {city} households can receive free phones. Apply online now.',
  'Free government phone service available in {city}. Check your eligibility today.',
  '{city}, {state} phone assistance program. Eligible residents can get free service.',
  'Connect in {city} with our government phone program. Apply to see if you qualify.',
  'Free phones serving {city} and {state}. Our program helps families stay connected.',
  '{city} free phone program information. See eligibility requirements and apply.',
  'Government phone benefits in {city}, {state}. Qualifying residents can enroll today.',
  'Free phone service for {city} residents. Check if you meet eligibility requirements.',
  '{city} wireless assistance program. Eligible {state} families can apply now.',
  'Stay connected in {city} with free government phones. Apply online today.',
  'Free phone enrollment in {city}, {state}. Our program serves qualifying households.',
  '{city} government phone assistance. See if you qualify for free service.',
  'Free phones for {city}, {state} families. Check eligibility and apply now.',
  '{city} connectivity program enrollment. Eligible residents can get free phones.',
  'Government phone program serving {city}. Apply today for free service.',
  'Free phone benefits available in {city}, {state}. Check your eligibility now.',
  '{city} free phone service enrollment. Our program helps families connect.',
  'Qualifying {city} residents can access free phones. Apply online in minutes.',
  'Free government phone program in {city}. See if you meet the requirements.',
  '{city}, {state} free phone benefits. Eligible households can enroll today.',
  'Phone assistance for {city} residents. Check eligibility for free service.',
  'Free phones in {city} through government programs. Apply now to qualify.',
  '{city} phone program enrollment. Eligible {state} residents can apply today.'
];

export interface CityVariations {
  intro: string;
  description: string;
}

export function getCityVariations(domain: string, city: string, state: string): CityVariations {
  const cityKey = `${city}-${state}`.toLowerCase();
  
  const introTemplate = selectVariation(CITY_INTROS, domain, `city-intro-${cityKey}`);
  const descTemplate = selectVariation(CITY_DESCRIPTIONS, domain, `city-desc-${cityKey}`);
  
  return {
    intro: introTemplate.replace(/{city}/g, city).replace(/{state}/g, state),
    description: descTemplate.replace(/{city}/g, city).replace(/{state}/g, state),
  };
}

// ============================================
// BACKWARD COMPATIBILITY
// Wrapper for old getContentVariations function
// ============================================

import { getHeroVariations as getHero } from './variations/hero-variations';
import { getFooterVariations as getFooter } from './variations/footer-variations';
import { getCTAVariations as getCTA } from './variations/cta-variations';

export interface ContentVariations {
  heroStats: { stat1: { value: string; label: string }; stat2: { value: string; label: string }; stat3: { value: string; label: string } };
  heroTagline: string;
  heroSubtext: string;
  trustBadges: string[];
  ctaButton: string;
  ctaSubtext: string;
  footerTagline: string;
  copyright: string;
  disclaimer: string;
}

export function getContentVariations(domain: string): ContentVariations {
  const hero = getHero(domain);
  const footer = getFooter(domain);
  const cta = getCTA(domain);
  
  return {
    heroStats: hero.stats,
    heroTagline: hero.tagline,
    heroSubtext: hero.subtext,
    trustBadges: hero.trustBadges,
    ctaButton: cta.primaryButton,
    ctaSubtext: cta.subtext,
    footerTagline: footer.tagline,
    copyright: footer.copyright,
    disclaimer: footer.disclaimer,
  };
}

// ============================================
// ADDITIONAL BACKWARD COMPATIBILITY EXPORTS
// For components that use older function names
// ============================================

// CTA Section variations (used by HeroAdvanced, CTASection, StateSelector, FooterMega)
const CTA_HEADINGS = [
  'Get Your Free {keyword} Today', 'Claim Your Free {keyword}', 'Start Your Free {keyword}',
  'Access Your Free {keyword}', 'Receive Your Free {keyword}', 'Obtain Your Free {keyword}',
  'Get {keyword} at No Cost', 'Free {keyword} Available Now', 'Your Free {keyword} Awaits',
  'Qualify for Free {keyword}', 'Apply for Free {keyword}', 'Enroll for Free {keyword}',
  'Sign Up for Free {keyword}', 'Register for Free {keyword}', 'Get Connected with Free {keyword}',
  'Free {keyword} for You', 'Your {keyword} is Free', 'No-Cost {keyword} Program',
  '{keyword} at Zero Cost', 'Complimentary {keyword} Service', 'Free {keyword} Benefits',
  'Unlock Free {keyword}', 'Discover Free {keyword}', 'Experience Free {keyword}'
];

const SECONDARY_BUTTONS = [
  'Learn More', 'See Details', 'View Programs', 'Explore Options', 'Find Out More',
  'Discover Benefits', 'Read More', 'Get Info', 'More Information', 'See How It Works',
  'Program Details', 'View Benefits', 'Explore Programs', 'Learn About Programs',
  'See All Options', 'View All Programs', 'Check Programs', 'Browse Programs',
  'See Eligibility', 'View Requirements', 'Check Requirements', 'Learn Requirements'
];

const TERTIARY_BUTTONS = [
  'Contact Us', 'Get Help', 'Need Assistance?', 'Questions?', 'Talk to Us',
  'Reach Out', 'Get Support', 'Help Center', 'Support Team', 'Ask Us',
  'Have Questions?', 'Need Help?', 'Contact Support', 'Get Answers', 'FAQ'
];

export interface CTASectionVariations {
  heading: string;
  secondaryButton: string;
  tertiaryButton: string;
}

export function getCTASectionVariations(domain: string, keyword: string): CTASectionVariations {
  const hash = hashString(domain);
  
  return {
    heading: CTA_HEADINGS[hash % CTA_HEADINGS.length].replace('{keyword}', keyword),
    secondaryButton: SECONDARY_BUTTONS[(hash + 1) % SECONDARY_BUTTONS.length],
    tertiaryButton: TERTIARY_BUTTONS[(hash + 2) % TERTIARY_BUTTONS.length],
  };
}

// Navigation variations (used by Navbars and Footers)
const NAV_HOME_LABELS = ['Home', 'Main', 'Start', 'Welcome', 'Homepage'];
const NAV_PROGRAMS_LABELS = ['Programs', 'Services', 'Benefits', 'Offerings', 'Plans'];
const NAV_ELIGIBILITY_LABELS = ['Eligibility', 'Qualify', 'Requirements', 'Who Qualifies', 'Check Eligibility'];
const NAV_PROVIDERS_LABELS = ['Providers', 'Carriers', 'Partners', 'Companies', 'Networks'];
const NAV_FAQ_LABELS = ['FAQ', 'Help', 'Questions', 'Support', 'Info'];
const NAV_CONTACT_LABELS = ['Contact', 'Reach Us', 'Get in Touch', 'Connect', 'Contact Us'];

const NAV_ORDER_VARIATIONS = [
  ['home', 'programs', 'eligibility', 'providers', 'faq', 'contact'],
  ['home', 'eligibility', 'programs', 'providers', 'faq', 'contact'],
  ['home', 'programs', 'providers', 'eligibility', 'faq', 'contact'],
  ['home', 'eligibility', 'providers', 'programs', 'faq', 'contact'],
  ['home', 'providers', 'programs', 'eligibility', 'faq', 'contact'],
  ['home', 'programs', 'eligibility', 'faq', 'providers', 'contact'],
];

export interface NavItem {
  label: string;
  href: string;
}

export interface NavVariations {
  navItems: NavItem[];
  ctaText: string;
  ctaButton: string;
  ctaHref: string;
}

const NAV_CTA_TEXTS = [
  'Apply Now', 'Get Started', 'Check Eligibility', 'Enroll Now', 'Sign Up',
  'Start Application', 'Apply Free', 'Get Free Phone', 'Claim Now', 'Begin'
];

export function getNavVariations(domain: string): NavVariations {
  const hash = hashString(domain);
  
  const orderIndex = hash % NAV_ORDER_VARIATIONS.length;
  const order = NAV_ORDER_VARIATIONS[orderIndex];
  
  const navLabels: Record<string, { labels: string[]; href: string }> = {
    home: { labels: NAV_HOME_LABELS, href: '/' },
    programs: { labels: NAV_PROGRAMS_LABELS, href: '/programs' },
    eligibility: { labels: NAV_ELIGIBILITY_LABELS, href: '/eligibility' },
    providers: { labels: NAV_PROVIDERS_LABELS, href: '/providers' },
    faq: { labels: NAV_FAQ_LABELS, href: '/faq' },
    contact: { labels: NAV_CONTACT_LABELS, href: '/contact' },
  };
  
  const items = order.map((key, i) => {
    const config = navLabels[key];
    const labelIndex = (hash + i * 7) % config.labels.length;
    return { label: config.labels[labelIndex], href: config.href };
  });
  
  const ctaText = NAV_CTA_TEXTS[hash % NAV_CTA_TEXTS.length];
  return {
    navItems: items,
    ctaText: ctaText,
    ctaButton: ctaText,
    ctaHref: '/apply',
  };
}

// ============================================
// MORE BACKWARD COMPATIBILITY EXPORTS
// ============================================

// Mobile Menu Variations
const MOBILE_MENU_TAGLINES = [
  '📱 Get Your Free Phone Today!', '📱 Free Phone Program', '📱 Claim Your Free Phone',
  '📱 Government Phone Benefits', '📱 Free Wireless Service', '📱 Apply Now - Its Free',
  '📱 No Cost Phone Service', '📱 Free Phone & Data', '📱 Qualify in Minutes',
  '📱 Start Your Application', '📱 Check Eligibility Free', '📱 Free Phone Awaits'
];

export interface MobileMenuVariations {
  tagline: string;
  promoText: string;
  ctaButton: string;
  ctaSubtext: string;
}

const PROMO_TEXTS = [
  '🎉 Limited Time Offer!', '⚡ Fast Approval!', '✨ Special Promotion!',
  '🔥 Hot Deal!', '💯 100% Free!', '🚀 Quick & Easy!', '⭐ Top Rated!',
  '🎁 Free Gift!', '💰 Save Money!', '📱 Free Phone!'
];

export function getMobileMenuVariations(domain: string): MobileMenuVariations {
  const hash = hashString(domain);
  return {
    tagline: MOBILE_MENU_TAGLINES[hash % MOBILE_MENU_TAGLINES.length],
    promoText: PROMO_TEXTS[hash % PROMO_TEXTS.length],
    ctaButton: NAV_CTA_TEXTS[hash % NAV_CTA_TEXTS.length],
    ctaSubtext: 'No credit check • Instant approval',
  };
}

// How It Works Variations
const HOW_IT_WORKS_TITLES = [
  'How It Works', 'Simple Steps', 'Easy Process', 'Get Started', 'Quick Steps',
  'Your Path to Free Phone', '3 Easy Steps', 'Simple Process', 'How to Apply'
];

export interface HowItWorksVariations {
  title: string;
  step1: { title: string; description: string };
  step2: { title: string; description: string };
  step3: { title: string; description: string };
}

export function getHowItWorksVariations(domain: string): HowItWorksVariations {
  const hash = hashString(domain);
  return {
    title: HOW_IT_WORKS_TITLES[hash % HOW_IT_WORKS_TITLES.length],
    step1: { title: 'Check Eligibility', description: 'See if you qualify in seconds' },
    step2: { title: 'Apply Online', description: 'Complete our simple application' },
    step3: { title: 'Get Your Phone', description: 'Receive your free phone fast' },
  };
}

// Features Section Variations
export interface FeaturesSectionVariations {
  title: string;
  features: Array<{ title: string; description: string }>;
}

export function getFeaturesSectionVariations(domain: string): FeaturesSectionVariations {
  const hash = hashString(domain);
  return {
    title: 'Why Choose Us',
    features: [
      { title: 'Free Phone', description: 'Get a smartphone at no cost' },
      { title: 'Free Service', description: 'Monthly plan included free' },
      { title: 'No Contract', description: 'No long-term commitment' },
      { title: 'Fast Approval', description: 'Get approved quickly' },
    ],
  };
}

// Programs Section Variations
export interface ProgramsSectionVariations {
  title: string;
  programs: Array<{ name: string; description: string }>;
}

export function getProgramsSectionVariations(domain: string): ProgramsSectionVariations {
  return {
    title: 'Available Programs',
    programs: [
      { name: 'Lifeline', description: 'Federal phone assistance program' },
      { name: 'ACP', description: 'Affordable Connectivity Program' },
    ],
  };
}

// States Section Variations
export interface StatesSectionVariations {
  title: string;
  description: string;
}

export function getStatesSectionVariations(domain: string): StatesSectionVariations {
  const hash = hashString(domain);
  const titles = ['Browse by State', 'Find Your State', 'Select Your State', 'Available States'];
  return {
    title: titles[hash % titles.length],
    description: 'Free government phones are available in all 50 states',
  };
}

// Text Variation helper
export function getTextVariation(domain: string, texts: string[]): string {
  const hash = hashString(domain);
  return texts[hash % texts.length];
}

// Re-export for any other missing functions
export function getAllVariations(domain: string) {
  return {
    content: getContentVariations(domain),
    nav: getNavVariations(domain),
    mobileMenu: getMobileMenuVariations(domain),
    howItWorks: getHowItWorksVariations(domain),
    features: getFeaturesSectionVariations(domain),
    programs: getProgramsSectionVariations(domain),
    states: getStatesSectionVariations(domain),
  };
}

// ============================================
// CITY-SPECIFIC FUNCTIONS (for [state]/[city].astro)
// ============================================

export interface CityData {
  city: string;
  state: string;
  population?: number;
  county?: string;
}

export interface StateData {
  name: string;
  abbreviation: string;
}

export function getCityContentVariations(domain: string, city: string, state: string) {
  return getCityVariations(domain, city, state);
}

export interface CityStats {
  eligibleResidents: string;
  approvalRate: string;
  avgSavings: string;
}

export function getCityStats(domain: string, city: string): CityStats {
  const hash = hashString(domain + city);
  const eligibleNums = ['15,000+', '20,000+', '25,000+', '30,000+', '35,000+', '40,000+', '45,000+', '50,000+'];
  const approvalRates = ['95%', '96%', '97%', '98%', '99%'];
  const savings = ['$50/month', '$55/month', '$60/month', '$65/month', '$70/month'];
  
  return {
    eligibleResidents: eligibleNums[hash % eligibleNums.length],
    approvalRate: approvalRates[(hash + 1) % approvalRates.length],
    avgSavings: savings[(hash + 2) % savings.length],
  };
}

export interface CityFacts {
  fact1: string;
  fact2: string;
  fact3: string;
}

export function getCityFacts(domain: string, city: string, state: string): CityFacts {
  const hash = hashString(domain + city);
  return {
    fact1: `${city} residents qualify for free government phones`,
    fact2: `Multiple carriers serve the ${city}, ${state} area`,
    fact3: `Same-day approval available for ${city} applicants`,
  };
}

// State content variations
export function getStateContentVariations(domain: string, state: string) {
  const hash = hashString(domain + state);
  return {
    intro: `Free government phones available in ${state}`,
    description: `Residents of ${state} can qualify for free phone service through federal programs.`,
  };
}
