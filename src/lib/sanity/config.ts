const API_VERSION = '2024-12-01';

export function getSanityProjectId(): string | undefined {
  const id = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();
  return id || undefined;
}

export function getSanityDataset(): string {
  return process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || 'production';
}

export function isSanityConfigured(): boolean {
  return Boolean(getSanityProjectId());
}

export function requireSanityInCi(): void {
  if (process.env.CI === 'true' && !isSanityConfigured()) {
    throw new Error('CI build requires NEXT_PUBLIC_SANITY_PROJECT_ID to be set.');
  }
}

export { API_VERSION };