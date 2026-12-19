import imageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import { createBuildSanityClient } from './client';

export function urlForImage(source: SanityImageSource | undefined): string | undefined {
  if (!source) return undefined;
  const client = createBuildSanityClient();
  if (!client) {
    const direct = (source as { asset?: { url?: string } }).asset?.url;
    return direct;
  }
  return imageUrlBuilder(client).image(source).width(1200).auto('format').url();
}