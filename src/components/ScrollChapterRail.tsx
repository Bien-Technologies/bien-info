'use client';

import React, { useEffect, useState } from 'react';
import { HOME_CHAPTERS } from '@/data/site';

export function ScrollChapterRail() {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>(HOME_CHAPTERS[0].id);

  useEffect(() => {
    function sync() {
      const y = window.scrollY || 0;
      setVisible(y > 320);

      const trigger = y + window.innerHeight * 0.36;
      let current: string = HOME_CHAPTERS[0].id;
      for (const ch of HOME_CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= trigger) {
          current = ch.id;
        }
      }
      setActiveId(current);
    }

    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync, { passive: true });
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  return (
    <nav
      aria-label="Page sections"
      className={`chapter-rail${visible ? ' is-visible' : ''}`}
    >
      {HOME_CHAPTERS.map((ch) => (
        <a
          key={ch.id}
          href={`#${ch.id}`}
          className={`chapter-pill${activeId === ch.id ? ' is-active' : ''}`}
        >
          {ch.label}
        </a>
      ))}
    </nav>
  );
}
