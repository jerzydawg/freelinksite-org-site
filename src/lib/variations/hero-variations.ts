// Hero section content variations
import { selectVariation } from './hash';

const HERO_STATS = [
  { stat1: { value: '10M+', label: 'Americans Helped' }, stat2: { value: '50', label: 'States Covered' }, stat3: { value: '98%', label: 'Approval Rate' } },
  { stat1: { value: '12M+', label: 'People Served' }, stat2: { value: '50', label: 'States Available' }, stat3: { value: '97%', label: 'Success Rate' } },
  { stat1: { value: '8M+', label: 'Families Assisted' }, stat2: { value: '50', label: 'State Coverage' }, stat3: { value: '99%', label: 'Satisfaction' } },
  { stat1: { value: '15M+', label: 'Users Nationwide' }, stat2: { value: 'All 50', label: 'States' }, stat3: { value: '96%', label: 'Approved' } },
  { stat1: { value: '11M+', label: 'Customers Happy' }, stat2: { value: '50+', label: 'Service Areas' }, stat3: { value: '95%', label: 'Qualify' } },
  { stat1: { value: '9M+', label: 'Lives Changed' }, stat2: { value: 'Nationwide', label: 'Coverage' }, stat3: { value: '98%', label: 'Get Approved' } },
  { stat1: { value: '14M+', label: 'Phones Given' }, stat2: { value: 'USA Wide', label: 'Service' }, stat3: { value: '97%', label: 'Acceptance' } },
  { stat1: { value: '7M+', label: 'Connected' }, stat2: { value: '50 States', label: 'Supported' }, stat3: { value: '99%', label: 'Happy Users' } },
  { stat1: { value: '13M+', label: 'Enrolled' }, stat2: { value: 'Every State', label: 'Available' }, stat3: { value: '96%', label: 'Eligible' } },
  { stat1: { value: '16M+', label: 'Beneficiaries' }, stat2: { value: 'Continental', label: 'US Coverage' }, stat3: { value: '95%', label: 'Approved Fast' } },
];

const HERO_TAGLINES = [
  'Free Government Phone Program', 'Get Your Free Phone Today', 'Free Phones for Eligible Americans',
  'Government Wireless Assistance', 'Free Mobile Service Program', 'Lifeline Phone Benefits',
  'Free Cell Phone Program', 'Government Phone Assistance', 'Free Wireless Benefits',
  'Affordable Connectivity Program', 'Free Phone & Service', 'Government Mobile Benefits',
  'Free Smartphone Program', 'Wireless Assistance Benefits', 'Free Communication Service',
  'Government Phone Program', 'Free Device & Plan', 'Mobile Assistance Program',
  'Free Phone Initiative', 'Wireless Benefit Program', 'Government Free Phone',
  'Free Mobile Benefits', 'Phone Assistance Program', 'Free Connectivity Service',
  'Government Wireless Program', 'Free Phone & Data', 'Mobile Benefit Program',
  'Free Communication Benefits', 'Wireless Support Program', 'Government Phone Initiative',
  'Free Device Program', 'Phone Benefit Service', 'Free Mobile Initiative',
  'Government Connectivity', 'Free Wireless Program', 'Mobile Support Benefits',
  'Free Phone Service', 'Wireless Assistance Plan', 'Government Mobile Program',
  'Free Device Benefits', 'Phone Support Program', 'Free Connectivity Benefits',
  'Government Wireless Benefits', 'Free Mobile Plan', 'Phone Assistance Benefits',
  'Free Communication Program', 'Wireless Benefit Service', 'Government Phone Benefits',
  'Free Device Initiative', 'Mobile Assistance Benefits', 'Free Phone Benefits',
  'Government Support Program', 'Free Wireless Initiative'
];

const HERO_SUBTEXTS = [
  'Join millions of Americans staying connected', 'Connect with family and opportunities',
  'Stay connected without the cost', 'Your gateway to free communication',
  'Bridging the digital divide', 'Keeping America connected', 'Communication for everyone',
  'Free service for qualifying households', 'Connect to what matters most',
  'Your free phone awaits', 'Stay in touch, stay connected', 'Free phones, real connections',
  'Empowering communication nationwide', 'Your connection to the world',
  'Free service, endless possibilities', 'Connecting communities together',
  'Your lifeline to communication', 'Free phones for those who need them',
  'Stay connected, stay informed', 'Your free connection starts here',
  'Bridging gaps, building connections', 'Free service for eligible Americans',
  'Your communication partner', 'Connecting you to opportunities',
  'Free phones, brighter futures', 'Your gateway to staying connected',
  'Empowering families nationwide', 'Free service, real impact',
  'Your connection matters', 'Keeping families connected',
  'Free phones, lasting connections', 'Your lifeline to the world',
  'Connecting America together', 'Free service, genuine care',
  'Your communication solution', 'Bridging the connectivity gap',
  'Free phones for qualifying families', 'Your path to staying connected',
  'Empowering communication access', 'Free service, meaningful connections',
  'Your connection starts today', 'Keeping communities connected',
  'Free phones, real support', 'Your gateway to communication',
  'Connecting lives nationwide', 'Free service, trusted provider',
  'Your communication lifeline', 'Bridging digital barriers',
  'Free phones, genuine help', 'Your connection to success',
  'Empowering digital access', 'Free service, caring support'
];

const TRUST_BADGES = [
  ['Trusted by Millions', 'Verified Service', 'Secure & Safe'],
  ['Official Partner', '5-Star Rated', 'Fast Approval'],
  ['Government Approved', 'Top Rated', 'Instant Verification'],
  ['Authorized Provider', 'Highly Rated', 'Quick Process'],
  ['Certified Service', 'Best Rated', 'Easy Application'],
  ['Verified Partner', '4.9 Stars', 'Secure Platform'],
  ['Trusted Provider', 'Excellent Rating', 'Fast Service'],
  ['Official Service', 'Premium Rated', 'Safe & Secure'],
  ['Authorized Partner', 'Top Choice', 'Quick Approval'],
  ['Certified Provider', 'Highly Trusted', 'Easy Process'],
  ['Verified Service', 'Best Choice', 'Instant Approval'],
  ['Trusted Partner', '5-Star Service', 'Secure Enrollment'],
  ['Official Provider', 'Top Rated Service', 'Fast Enrollment'],
  ['Authorized Service', 'Premium Choice', 'Safe Platform'],
  ['Certified Partner', 'Excellent Service', 'Quick Verification'],
  ['Verified Provider', 'Best Service', 'Easy Enrollment'],
  ['Trusted Service', 'Highly Recommended', 'Instant Process'],
  ['Official Partner', 'Top Provider', 'Secure Application'],
  ['Authorized Provider', '4.8 Stars', 'Fast Verification'],
  ['Certified Service', 'Premium Provider', 'Safe Enrollment'],
  ['Verified Partner', 'Excellent Choice', 'Quick Application'],
  ['Trusted Provider', 'Best Provider', 'Easy Verification'],
  ['Official Service', 'Top Service', 'Instant Enrollment']
];

export interface HeroVariations {
  stats: { stat1: { value: string; label: string }; stat2: { value: string; label: string }; stat3: { value: string; label: string } };
  tagline: string;
  subtext: string;
  trustBadges: string[];
}

export function getHeroVariations(domain: string): HeroVariations {
  return {
    stats: selectVariation(HERO_STATS, domain, 'stats'),
    tagline: selectVariation(HERO_TAGLINES, domain, 'tagline'),
    subtext: selectVariation(HERO_SUBTEXTS, domain, 'subtext'),
    trustBadges: selectVariation(TRUST_BADGES, domain, 'trust-badges'),
  };
}
