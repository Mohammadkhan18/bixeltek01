const PRODUCTION_HOSTNAMES = new Set(["bixeltek.com", "www.bixeltek.com"]);

export function isVercelPreview(): boolean {
  return process.env.VERCEL_ENV === "preview";
}

export function getConfiguredStagingHostnames(): string[] {
  const raw = [
    process.env.STAGING_HOSTNAMES,
    process.env.NEXT_PUBLIC_STAGING_HOSTNAMES,
  ]
    .filter(Boolean)
    .join(",");

  return raw
    .split(",")
    .map((h) => normalizeHost(h))
    .filter((h) => h.length > 0 && !PRODUCTION_HOSTNAMES.has(h));
}

export function normalizeHost(host?: string | null): string {
  if (!host) return "";
  const first = host.split(",")[0]?.trim().toLowerCase() ?? "";
  return first.replace(/:\d+$/, "");
}

export function isStagingHost(host?: string | null): boolean {
  const normalized = normalizeHost(host);
  if (!normalized || PRODUCTION_HOSTNAMES.has(normalized)) {
    return false;
  }

  if (normalized.endsWith(".vercel.app")) {
    return true;
  }

  const configured = getConfiguredStagingHostnames();
  return configured.includes(normalized);
}

export function isStagingRequest(host?: string | null): boolean {
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true") {
    return false;
  }

  return isVercelPreview() || isStagingHost(host);
}
