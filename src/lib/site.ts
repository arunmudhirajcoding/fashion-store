/** Canonical URL for this deployment; omit host-based metadata when no public domain is configured. */
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
const vercelUrl = process.env.VERCEL_URL;

export const SITE_URL = configuredUrl
  ? new URL(configuredUrl).origin
  : vercelUrl
    ? `https://${vercelUrl}`
    : undefined;
