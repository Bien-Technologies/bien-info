import { createClient, type SanityClient } from '@sanity/client';
import { API_VERSION, getSanityDataset, getSanityProjectId } from './config';

export function createBuildSanityClient(): SanityClient | null {
  const projectId = getSanityProjectId();
  if (!projectId) return null;

  return createClient({
    projectId,
    dataset: getSanityDataset(),
    apiVersion: API_VERSION,
    useCdn: false,
    perspective: 'published',
    token: process.env.SANITY_API_READ_TOKEN,
  });
}