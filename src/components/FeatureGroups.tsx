'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function FeatureGroups({ children, expandDesktop }: { children: ReactNode; expandDesktop: boolean }) {
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!expandDesktop) return;
    const desktop = matchMedia('(min-width: 881px)');
    function update() {
      list.current?.querySelectorAll('details').forEach((group, index) => {
        group.open = desktop.matches || index === 0;
      });
    }
    update();
    desktop.addEventListener('change', update);
    return () => desktop.removeEventListener('change', update);
  }, [expandDesktop]);
  return <div className="feature-groups expandable-groups" ref={list}>{children}</div>;
}
