'use client';
import { useRef, type ReactNode } from 'react';

export function ZoomImage({name,title,alt,children}:{name:string;title:string;alt:string;children:ReactNode}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const opener=useRef<HTMLButtonElement>(null);
  return <>
    <button type="button" className="zoom-image" ref={opener} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      {children}<span>Open larger view</span>
    </button>
    <dialog className="zoom-view" aria-label={title} ref={dialog} onClose={()=>opener.current?.focus()}>
      <button type="button" className="btn" onClick={()=>dialog.current?.close()}>Close</button>
      <div tabIndex={0} role="region" aria-label="Enlarged screenshot"><img loading="lazy" src={'/elevate/'+name+'-1920.webp'} alt={alt}/></div>
      <p>Bien Elevate, beta. Sample data.</p>
    </dialog>
  </>;
}
