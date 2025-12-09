// Page-level content variations for .astro files
import { selectVariation } from './hash';

// 53 variations each (prime number for better distribution)
const CHECK_ELIGIBILITY = [
  'Check Eligibility', 'Verify Eligibility', 'See If You Qualify', 'Check Your Status',
  'Start Qualification', 'Begin Eligibility Check', 'Confirm Eligibility', 'Review Status',
  'Check Qualification', 'Verify Status', 'See Eligibility', 'Start Check',
  'Begin Verification', 'Confirm Status', 'Review Eligibility', 'Check Now',
  'Verify Now', 'Qualify Now', 'Get Started', 'Begin Now', 'Start Today',
  'Check Today', 'Verify Today', 'Qualify Today', 'See If Eligible',
  'Am I Eligible', 'Do I Qualify', 'Check My Status', 'My Eligibility',
  'Eligibility Check', 'Qualification Check', 'Status Check', 'Quick Check',
  'Fast Check', 'Easy Check', 'Simple Check', 'Free Check', 'Instant Check',
  'Check In Seconds', 'Verify In Seconds', 'Quick Verification', 'Fast Verification',
  'Start Verification', 'Begin Qualification', 'Confirm Qualification', 'Review Qualification',
  'Check Your Eligibility', 'Verify Your Eligibility', 'See Your Status', 'Check Your Qualification',
  'Start Your Check', 'Begin Your Check', 'Confirm Your Status'
];

const NO_CREDIT = [
  'No credit check required', 'Credit check not required', 'No credit checks needed',
  'Skip the credit check', 'Zero credit checks', 'No credit verification',
  'Credit-free application', 'No credit history needed', 'Credit check waived',
  'No credit inquiry', 'Skip credit verification', 'No credit pull required',
  'Credit not checked', 'No credit screening', 'Credit-free signup',
  'No credit review', 'Skip credit review', 'No credit assessment',
  'Credit assessment waived', 'No credit evaluation', 'Credit-free enrollment',
  'No credit score needed', 'Credit score not required', 'No credit report pulled',
  'Credit report not needed', 'No hard credit pull', 'Soft credit only',
  'No credit impact', 'Credit-friendly', 'Credit-neutral application',
  'No credit barriers', 'Credit check free', 'Without credit check',
  'No checking your credit', 'Your credit stays safe', 'Credit protected',
  'No credit worries', 'Credit-worry free', 'Easy on credit',
  'Gentle on credit', 'Credit-safe process', 'No credit hassle',
  'Hassle-free credit', 'No credit concerns', 'Credit concern free',
  'No credit stress', 'Stress-free credit', 'Credit-stress free',
  'No credit anxiety', 'Anxiety-free credit', 'Credit-anxiety free',
  'Simple credit process', 'Easy credit process'
];

const INSTANT_APPROVAL = [
  'Instant approval', 'Fast approval', 'Quick approval', 'Rapid approval',
  'Immediate approval', 'Same-day approval', 'Swift approval', 'Speedy approval',
  'Express approval', 'Lightning approval', 'Instant decision', 'Fast decision',
  'Quick decision', 'Rapid decision', 'Immediate decision', 'Same-day decision',
  'Approval in minutes', 'Decision in minutes', 'Minutes to approval',
  'Quick turnaround', 'Fast turnaround', 'Rapid turnaround', 'Swift turnaround',
  'Instant results', 'Fast results', 'Quick results', 'Rapid results',
  'Immediate results', 'Results in minutes', 'Know instantly', 'Know quickly',
  'Find out fast', 'Find out instantly', 'Get approved fast', 'Get approved quickly',
  'Quick enrollment', 'Fast enrollment', 'Rapid enrollment', 'Swift enrollment',
  'Instant enrollment', 'Enroll quickly', 'Enroll fast', 'Enroll instantly',
  'Speedy process', 'Fast process', 'Quick process', 'Rapid process',
  'Streamlined approval', 'Efficient approval', 'Smooth approval',
  'Hassle-free approval', 'Easy approval', 'Simple approval'
];

const GET_FREE_PHONE = [
  'Get Free Phone', 'Claim Free Phone', 'Receive Free Phone', 'Obtain Free Phone',
  'Get Your Phone', 'Claim Your Phone', 'Receive Your Phone', 'Get Phone Now',
  'Claim Phone Now', 'Free Phone Awaits', 'Your Free Phone', 'Free Phone Ready',
  'Get Started Free', 'Start Free', 'Begin Free', 'Enroll Free',
  'Sign Up Free', 'Register Free', 'Apply Free', 'Join Free',
  'Get Device Free', 'Claim Device Free', 'Free Device Awaits', 'Your Free Device',
  'Get Smartphone Free', 'Claim Smartphone Free', 'Free Smartphone', 'Your Free Smartphone',
  'Get Mobile Free', 'Claim Mobile Free', 'Free Mobile Device', 'Your Free Mobile',
  'Activate Free Phone', 'Activate Your Phone', 'Start Your Phone', 'Begin Your Phone',
  'Get Connected Free', 'Connect Free', 'Free Connection', 'Your Free Connection',
  'Get Service Free', 'Claim Service Free', 'Free Service', 'Your Free Service',
  'Get Plan Free', 'Claim Plan Free', 'Free Plan', 'Your Free Plan',
  'Start Service Free', 'Begin Service Free', 'Activate Service Free',
  'Get Your Free Device', 'Claim Your Free Device'
];

const APPLY_NOW = [
  'Apply Now', 'Apply Today', 'Start Application', 'Begin Application',
  'Submit Application', 'Apply Online', 'Apply Free', 'Apply Instantly',
  'Quick Apply', 'Fast Apply', 'Easy Apply', 'Simple Apply',
  'Apply In Minutes', 'Apply In Seconds', 'One-Click Apply', 'Instant Apply',
  'Start Now', 'Begin Now', 'Get Started', 'Start Today',
  'Begin Today', 'Enroll Now', 'Enroll Today', 'Sign Up Now',
  'Sign Up Today', 'Register Now', 'Register Today', 'Join Now',
  'Join Today', 'Activate Now', 'Activate Today', 'Claim Now',
  'Claim Today', 'Get Now', 'Get Today', 'Receive Now',
  'Receive Today', 'Start Free', 'Begin Free', 'Enroll Free',
  'Sign Up Free', 'Register Free', 'Join Free', 'Apply Here',
  'Start Here', 'Begin Here', 'Enroll Here', 'Sign Up Here',
  'Register Here', 'Join Here', 'Apply Online Now', 'Start Online',
  'Begin Online', 'Enroll Online'
];

const LEARN_MORE = [
  'Learn More', 'Find Out More', 'Discover More', 'Read More',
  'See Details', 'View Details', 'Get Details', 'More Info',
  'More Information', 'Full Details', 'Complete Details', 'All Details',
  'See More', 'View More', 'Explore More', 'Discover Details',
  'Learn Details', 'Find Details', 'Get More Info', 'See Full Info',
  'View Full Info', 'Complete Info', 'All Info', 'Full Info',
  'Explore Details', 'Read Details', 'Check Details', 'Review Details',
  'See Information', 'View Information', 'Get Information', 'Find Information',
  'Learn Information', 'Discover Information', 'Explore Information', 'Read Information',
  'Check Information', 'Review Information', 'See How', 'Learn How',
  'Find How', 'Discover How', 'See Why', 'Learn Why',
  'Find Why', 'Discover Why', 'How It Works', 'Why Choose Us',
  'Our Benefits', 'Key Benefits', 'Main Benefits', 'Top Benefits',
  'See Benefits', 'View Benefits'
];

export interface PageVariations {
  checkEligibility: string;
  noCredit: string;
  instantApproval: string;
  getFreePhone: string;
  applyNow: string;
  learnMore: string;
}

export function getPageVariations(domain: string): PageVariations {
  return {
    checkEligibility: selectVariation(CHECK_ELIGIBILITY, domain, 'check'),
    noCredit: selectVariation(NO_CREDIT, domain, 'credit'),
    instantApproval: selectVariation(INSTANT_APPROVAL, domain, 'approval'),
    getFreePhone: selectVariation(GET_FREE_PHONE, domain, 'phone'),
    applyNow: selectVariation(APPLY_NOW, domain, 'apply'),
    learnMore: selectVariation(LEARN_MORE, domain, 'learn'),
  };
}
