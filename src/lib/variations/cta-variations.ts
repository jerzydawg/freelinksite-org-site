// CTA (Call to Action) content variations
import { selectVariation } from './hash';

const CTA_BUTTONS = [
  'Check Eligibility', 'Verify Eligibility', 'See If You Qualify', 'Get Started',
  'Apply Now', 'Start Application', 'Check Now', 'Verify Now', 'Qualify Now',
  'Begin Check', 'Start Check', 'Apply Today', 'Get Your Phone', 'Claim Phone',
  'Start Free', 'Enroll Now', 'Sign Up Free', 'Register Now', 'Join Now',
  'Get Connected', 'Connect Now', 'Start Today', 'Begin Today', 'Apply Free',
  'Check Status', 'Verify Status', 'See Status', 'My Eligibility', 'Am I Eligible',
  'Do I Qualify', 'Check Qualification', 'Verify Qualification', 'Start Enrollment',
  'Begin Enrollment', 'Enroll Today', 'Sign Up Today', 'Register Today', 'Join Today',
  'Get Started Now', 'Apply Online', 'Check Online', 'Verify Online', 'Qualify Online',
  'Start Online', 'Begin Online', 'Enroll Online', 'Sign Up Online', 'Register Online',
  'Join Online', 'Connect Online', 'Get Phone Now', 'Claim Phone Now', 'Get Free Phone',
  'Claim Free Phone', 'Start Free Application', 'Begin Free Application'
];

const CTA_SUBTEXTS = [
  'Takes less than 2 minutes', 'Quick and easy process', 'No credit check required',
  'Free to apply', 'Instant results', 'Fast approval', 'Simple application',
  'Get approved today', 'Start in seconds', 'Easy enrollment', 'No cost to check',
  'Free eligibility check', 'Quick verification', 'Fast and simple', 'No obligation',
  'Risk-free application', 'Secure process', 'Private and confidential', 'Safe to apply',
  'No hidden fees', 'Completely free', 'No strings attached', 'Easy to qualify',
  'Most people qualify', 'High approval rate', 'Quick response', 'Fast turnaround',
  'Same day approval', 'Instant verification', 'Real-time results', 'Immediate response',
  'Quick enrollment', 'Fast signup', 'Easy registration', 'Simple process',
  'Streamlined application', 'Efficient process', 'Hassle-free', 'No paperwork',
  'Online application', 'Apply from home', 'Mobile friendly', 'Apply anywhere',
  'Available 24/7', 'Always open', 'Apply anytime', 'No appointment needed',
  'Self-service', 'User friendly', 'Guided process', 'Step by step',
  'Clear instructions', 'Easy to follow', 'Simple steps', 'Quick steps'
];

const SECONDARY_CTAS = [
  'Learn More', 'Find Out More', 'See Details', 'View Programs', 'Explore Options',
  'Discover Benefits', 'Read More', 'Get Info', 'More Information', 'See How It Works',
  'How It Works', 'Program Details', 'See Benefits', 'View Benefits', 'Explore Benefits',
  'Learn About Programs', 'Discover Programs', 'See Programs', 'View Options',
  'Explore Programs', 'Find Programs', 'Browse Programs', 'See All Programs',
  'View All Programs', 'Explore All Programs', 'Learn About Benefits', 'Discover Options',
  'See All Options', 'View All Options', 'Explore All Options', 'Find Options',
  'Browse Options', 'See Eligibility', 'View Eligibility', 'Eligibility Info',
  'Eligibility Details', 'See Requirements', 'View Requirements', 'Requirements Info',
  'Requirements Details', 'Learn Requirements', 'Discover Requirements',
  'See Qualifications', 'View Qualifications', 'Qualification Info', 'Qualification Details',
  'Learn Qualifications', 'Discover Qualifications', 'See Criteria', 'View Criteria',
  'Criteria Info', 'Criteria Details', 'Learn Criteria', 'Discover Criteria'
];

export interface CTAVariations {
  primaryButton: string;
  subtext: string;
  secondaryButton: string;
}

export function getCTAVariations(domain: string): CTAVariations {
  return {
    primaryButton: selectVariation(CTA_BUTTONS, domain, 'cta-primary'),
    subtext: selectVariation(CTA_SUBTEXTS, domain, 'cta-subtext'),
    secondaryButton: selectVariation(SECONDARY_CTAS, domain, 'cta-secondary'),
  };
}
