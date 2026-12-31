import React from 'react';
import type { StringInputProps } from 'sanity';

export function SeoPreviewInput(_props: StringInputProps) {
  const doc = _props.document as {
    title?: string;
    excerpt?: string;
    seoTitle?: string;
    seoDescription?: string;
  };
  const title = doc.seoTitle || doc.title || 'Title';
  const desc = doc.seoDescription || doc.excerpt || 'Description';

  return (
    <div style={{ padding: '8px 0', fontFamily: 'system-ui', fontSize: 13 }}>
      <div style={{ color: '#1a0dab', fontSize: 18, lineHeight: 1.3 }}>{title}</div>
      <div style={{ color: '#006621', marginTop: 4 }}>bientechnologies.com › blog › …</div>
      <div style={{ color: '#545454', marginTop: 4, lineHeight: 1.45 }}>{desc}</div>
    </div>
  );
}