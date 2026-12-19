import type { PortableTextBlock } from '@portabletext/types';

type BlockLike = {
  _type?: string;
  children?: { text?: string }[];
  alt?: string;
};

export function portableTextToPlainText(blocks: unknown): string {
  if (!Array.isArray(blocks)) return '';
  const parts: string[] = [];
  for (const block of blocks as BlockLike[]) {
    if (block._type === 'block' && block.children) {
      const line = block.children.map((c) => c.text ?? '').join('');
      if (line.trim()) parts.push(line);
    }
  }
  return parts.join('\n');
}

export function normalizeSearchText(parts: string[]): string {
  return parts
    .join(' ')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function compressPlainBody(text: string, maxChars = 12000): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxChars) return normalized;
  return `${normalized.slice(0, maxChars)}…`;
}

export function estimateReadingMinutes(plain: string): number {
  const words = plain.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export type { PortableTextBlock };