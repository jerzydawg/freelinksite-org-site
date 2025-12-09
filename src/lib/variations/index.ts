// Central export for all variation modules
export { hashString, getCompoundHash, selectVariation } from './hash';
export { getPageVariations, type PageVariations } from './page-variations';
export { getHeroVariations, type HeroVariations } from './hero-variations';
export { getFooterVariations, type FooterVariations } from './footer-variations';
export { getCTAVariations, type CTAVariations } from './cta-variations';

// Combined variations for a site
export interface SiteVariations {
  page: import('./page-variations').PageVariations;
  hero: import('./hero-variations').HeroVariations;
  footer: import('./footer-variations').FooterVariations;
  cta: import('./cta-variations').CTAVariations;
}

export function getAllVariations(domain: string): SiteVariations {
  const { getPageVariations } = require('./page-variations');
  const { getHeroVariations } = require('./hero-variations');
  const { getFooterVariations } = require('./footer-variations');
  const { getCTAVariations } = require('./cta-variations');
  
  return {
    page: getPageVariations(domain),
    hero: getHeroVariations(domain),
    footer: getFooterVariations(domain),
    cta: getCTAVariations(domain),
  };
}
