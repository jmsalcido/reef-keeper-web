/** The live App Store listing for ReefKeeper: Aquarium Tracker. */
export const APP_STORE_URL =
  'https://apps.apple.com/us/app/reefkeeper-aquarium-tracker/id6780324072';

/** Canonical production origin used for SEO metadata and JSON-LD IDs. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://reefkeeper.beartrailworks.com').replace(
  /\/$/,
  '',
);

export const APP_NAME = 'ReefKeeper: Aquarium Tracker';
export const BRAND_NAME = 'ReefKeeper';
export const APP_DESCRIPTION =
  'ReefKeeper is the aquarium tracker for iPhone and iPad that logs water parameters in seconds, charts every trend, and reminds you of maintenance.';

/** Set to true when ReefKeeper for Mac can be downloaded from the App Store. */
export const MAC_APP_LIVE: boolean = false;

export const canonicalUrl = (path = '/') =>
  new URL(path.startsWith('/') ? path : `/${path}`, SITE_URL).toString();

export const canonicalAssetUrl = (path: string) => canonicalUrl(path);

/** Same-origin Cloudflare Worker endpoint, with an optional override for other deployments. */
export const SUPPORT_POST_URL = import.meta.env.VITE_SUPPORT_POST_URL || '/api/contact';
