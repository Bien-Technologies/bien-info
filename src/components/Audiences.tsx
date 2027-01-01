'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

const roles = ['Managers', 'Learners', 'Administrators'];

export function Audiences({children}: {children: ReactNode[]}) {
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const media = matchMedia('(max-width:639px)');
    const update = () => {
      setCompact(media.matches);
      if (!media.matches) setActive(i => Math.max(i, 0));
    };
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return <div className="el-audiences">
    {!compact && <div role="tablist" aria-label="Choose a role">
      {roles.map((role, i) => <button type="button" key={role} ref={el => { tabs.current[i] = el; }}
        role="tab" id={'role-'+i} aria-controls={'practice-'+i} aria-selected={active===i}
        tabIndex={active===i ? 0 : -1} onClick={()=>setActive(i)}
        onKeyDown={e=>{
          const next = new Map([['Home',0],['End',roles.length-1],['ArrowRight',(i+1)%roles.length],['ArrowLeft',(i+roles.length-1)%roles.length]]).get(e.key);
          if(next===undefined) return;
          e.preventDefault();
          setActive(next);
          tabs.current[next]?.focus();
        }}>{role}</button>)}
    </div>}
    {roles.map((role,i)=><div key={role}>
      {compact && <h3><button type="button" id={'role-'+i} aria-controls={'practice-'+i}
        aria-expanded={active===i} onClick={e=>{
          const button=e.currentTarget;
          setActive(active===i ? -1 : i);
          requestAnimationFrame(()=>button.scrollIntoView({block:'nearest'}));
        }}>{role}<span aria-hidden="true">{active===i?'−':'+'}</span></button></h3>}
      <div id={'practice-'+i} role={compact?'region':'tabpanel'} aria-labelledby={'role-'+i}
        className="audience-panel" hidden={active!==i} tabIndex={compact?undefined:0}>
        {children[i]}
      </div>
    </div>)}
  </div>;
}
