'use client';
import { useRef, useState, type ReactNode } from 'react';

const labels = { scenario: 'scenario brief', team: 'team page', feedback: 'feedback page', 'phone-scenarios': 'phone scenario list', 'phone-feedback': 'phone feedback', 'watch-ready': 'Apple Watch display', 'car-coaching': 'Android Auto display' };
type Props = {
  name: string;
  alt: string;
  width: number;
  height: number;
  mobile: number[] | null;
  source?: string;
  title?: string;
  phoneSource?: string;
  phoneAlt?: string;
  children: ReactNode;
};

export function ZoomImage({name,alt,width,height,mobile,source,title,phoneSource,phoneAlt,children}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const label = 'Open larger view of the ' + (title ?? labels[name as keyof typeof labels]);
  return <>
    <button type="button" className="zoom-image" ref={opener} aria-haspopup="dialog" aria-label={label}
      onClick={() => { setOpen(true); dialog.current?.showModal(); }}>
      {children}<span>{label}</span>
    </button>
    <dialog className="zoom-view" aria-label={'Bien Elevate ' + (title ?? labels[name as keyof typeof labels])} ref={dialog} onClose={() => {
      setOpen(false);
      setZoom(false);
      opener.current?.focus();
    }}>
      <header className="zoom-tools">
        <button type="button" className="btn" onClick={()=>dialog.current?.close()}>Close</button>
        <button type="button" className="second zoom-toggle" onClick={() => {
          stage.current?.scrollTo(0,0);
          setZoom(!zoom);
        }}>{zoom ? 'Zoom out' : 'Zoom in'}</button>
      </header>
      <div className="zoom-stage" data-zoom={zoom} role="region" ref={stage}
        tabIndex={zoom ? 0 : undefined} aria-label={'Enlarged ' + (title ?? labels[name as keyof typeof labels])}>
        {open && <picture>
          {mobile && <source media="(max-width:639px)" width={mobile[0]} height={mobile[1]}
            srcSet={phoneSource ?? '/elevate/phone-'+name+'-960.webp'} />}
          <img loading="eager" fetchPriority="high" width={width} height={height} src={source ?? '/elevate/'+name+'-1920.webp'} alt={phoneAlt && window.matchMedia("(max-width:639px)").matches ? phoneAlt : alt}/>
        </picture>}
      </div>
      <p>Bien Elevate, beta. Sample data.</p>
    </dialog>
  </>;
}
