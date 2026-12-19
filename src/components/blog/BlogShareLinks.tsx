'use client';

import React, { useState } from 'react';

export function BlogShareLinks({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent(url);
  const encTitle = encodeURIComponent(title);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="blog-share" aria-label="Share article">
      <span className="blog-share-label">Share</span>
      <a
        className="blog-share-link"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc}`}
        rel="noopener noreferrer"
        target="_blank"
      >
        LinkedIn
      </a>
      <a
        className="blog-share-link"
        href={`https://twitter.com/intent/tweet?url=${enc}&text=${encTitle}`}
        rel="noopener noreferrer"
        target="_blank"
      >
        X
      </a>
      <button type="button" className="blog-share-btn" onClick={copyLink}>
        {copied ? 'Copied' : 'Copy link'}
      </button>
    </div>
  );
}