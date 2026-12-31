'use client';
import { useEffect, useState } from 'react';

export function Theme() {
  const [theme, setTheme] = useState('system');
  useEffect(() => setTheme(document.documentElement.dataset.theme || 'system'), []);
  function choose(value: string) {
    setTheme(value);
    if (value === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = value;
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach(tag => {
      const dark = value === 'dark' || (value === 'system' && tag.media.includes('dark'));
      tag.content = dark ? '#0b1220' : '#ffffff';
    });
    try {
      if (value === 'system') localStorage.removeItem('bien-theme');
      else localStorage.setItem('bien-theme', value);
    } catch { /* The selection still applies when storage is blocked. */ }
  }
  return <label className="theme-choice">Theme
    <select value={theme} onChange={e => choose(e.target.value)}>
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  </label>;
}
