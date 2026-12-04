/**
 * Centralized monetization configuration for Google AdSense and Gumroad support links.
 */

export const ADSENSE_CLIENT_ID = 'ca-pub-3013644070225660';

export const ADSENSE_SCRIPT_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;

/**
 * Replace placeholder values with numeric AdSense ad unit slot IDs once approved.
 */
export const ADSENSE_SLOTS = {
  homeInline: 'PENDING_HOME_INLINE_SLOT',
  projectsInline: 'PENDING_PROJECTS_INLINE_SLOT',
  projectsLeftRail: 'PENDING_PROJECTS_LEFT_RAIL_SLOT',
  projectsRightRail: 'PENDING_PROJECTS_RIGHT_RAIL_SLOT',
  contactLeftRail: 'PENDING_CONTACT_LEFT_RAIL_SLOT',
  contactRightRail: 'PENDING_CONTACT_RIGHT_RAIL_SLOT',
  contactMobileRect: 'PENDING_CONTACT_RECT_SLOT',
} as const;

export const GUMROAD_SUPPORT_URL = 'https://rampersadjonathan.gumroad.com/l/bczhgb';

export const GUMROAD_PRODUCT_NAME = 'Support Jonathan Rampersad';

/**
 * Returns true when an AdSense slot ID is still a placeholder rather than a numeric unit ID.
 */
export function isPlaceholderAdSlot(slot: string): boolean {
  const trimmed = slot.trim();
  return trimmed.length === 0 || !/^\d+$/.test(trimmed) || /^0+$/.test(trimmed);
}
