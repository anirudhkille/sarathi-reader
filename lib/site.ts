const DEFAULT_PRODUCTION_URL = "https://sarathi-reader.vercel.app";
const DEVELOPMENT_URL = "http://localhost:3000";

type SiteEnv = Record<string, string | undefined>;

function normalizeUrl(value: string): string {
  const trimmed = value.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function resolveSiteUrl(env: SiteEnv = process.env): string {
  const configured = [env.NEXT_PUBLIC_SITE_URL, env.VERCEL_PROJECT_PRODUCTION_URL].find((value) =>
    value?.trim(),
  );
  const normalized = configured ? normalizeUrl(configured) : "";
  if (normalized) return normalized;
  return env.NODE_ENV === "development" ? DEVELOPMENT_URL : DEFAULT_PRODUCTION_URL;
}

export const siteUrl = resolveSiteUrl();
