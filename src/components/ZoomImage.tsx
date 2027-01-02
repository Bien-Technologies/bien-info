'use client';
import { useRef, useState, type ReactNode } from 'react';
import { siteCopy } from '@/data/siteCopy';

const labels = siteCopy.zoom.labels;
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
  const label = siteCopy.zoom.open(title ?? labels[name as keyof typeof labels]);
  return <>
    <button type="button" className="zoom-image" ref={opener} aria-haspopup="dialog" aria-label={label}
      onClick={() => { setOpen(true); dialog.current?.showModal(); }}>
      {children}<span>{label}</span>
    </button>
    <dialog className="zoom-view" aria-label={siteCopy.zoom.dialog(title ?? labels[name as keyof typeof labels])} ref={dialog} onClose={() => {
      setOpen(false);
      setZoom(false);
      opener.current?.focus();
    }}>
      <header className="zoom-tools">
        <button type="button" className="btn" onClick={()=>dialog.current?.close()}>{siteCopy.zoom.close}</button>
        <button type="button" className="second zoom-toggle" onClick={() => {
          stage.current?.scrollTo(0,0);
          setZoom(!zoom);
        }}>{zoom ? siteCopy.zoom.out : siteCopy.zoom.in}</button>
      </header>
      <div className="zoom-stage" data-zoom={zoom} role="region" ref={stage}
        tabIndex={zoom ? 0 : undefined} aria-label={siteCopy.zoom.region(title ?? labels[name as keyof typeof labels])}>
        {open && <picture>
          {mobile && <source media="(max-width:639px)" width={mobile[0]} height={mobile[1]}
            srcSet={phoneSource ?? '/elevate/phone-'+name+'-960.webp'} />}
          <img loading="eager" fetchPriority="high" width={width} height={height} src={source ?? '/elevate/'+name+'-1920.webp'} alt={phoneAlt && window.matchMedia("(max-width:639px)").matches ? phoneAlt : alt}/>
        </picture>}
      </div>
      <p>{siteCopy.zoom.note}</p>
    </dialog>
  </>;
}
