const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '');

export const SITE_URL =
  configuredSiteUrl || 'https://uniqueboutique1.vercel.app';
