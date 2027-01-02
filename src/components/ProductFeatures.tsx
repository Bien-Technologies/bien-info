import { FeatureGroups } from './FeatureGroups';
import { review } from '@/data/pilot';
import { productApprovals } from '@/data/productApprovals';
import './product-features.css';
import { siteCopy } from '@/data/siteCopy';

import { points, groups, details, type Product, type Line } from '@/data/siteProductFeatures';

const visible = ({id}: Pick<Line, 'id'>) => !id || review || productApprovals[id];

function Labels({id, selected, enterprise}: Omit<Line, 'text'>) {
  return <>
    {selected && <small className="beta-label">{siteCopy.features.selected}</small>}
    {enterprise && <small className="beta-label">{siteCopy.features.enterprise}</small>}
    {id && !productApprovals[id] && <small className="preview-gap">{siteCopy.features.pending} {id}</small>}
  </>;
}

export function ProductHighlights({product}: {product: Product}) {
  const items = points[product].filter(visible);
  if (!items.length) return null;
  const elevate = product === 'elevate';
  return <section className="product-highlights">
    <h2>{elevate ? siteCopy.features.elevateHeading : siteCopy.features.vitalisHeading}</h2>
    {elevate && <p>{siteCopy.features.elevateDescription}</p>}
    <div className="feature-points">{items.map(point =>
      <article key={point.id}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" aria-hidden="true"><path d={point.path} /></svg>
        <h3>{point.title}</h3>
        <p>{point.text}</p>
        <Labels {...point} />
      </article>)}</div>
  </section>;
}

export function ProductFeatures({product}: {product: Product}) {
  const items = Object.entries(groups[product]).map(([title, lines]) => ({title, lines: lines.filter(visible)})).filter(group => group.lines.length);
  if (!items.length) return null;
  return <section className="product-features">
    <h2>{siteCopy.features.heading(product === 'elevate' ? 'Elevate' : 'Vitalis')}</h2>
    <p>{siteCopy.features.availability}</p>
    <FeatureGroups expandDesktop={product === 'vitalis'}>{items.map(({title,lines}, index) =>
      <details key={title} open={index === 0}>
        <summary>{title}</summary>
        <ul>{lines.map(line => <li key={line.text}>{line.text} <Labels {...line} /></li>)}</ul>
        {lines.some(line => line.id === 23) && <p><small>{siteCopy.features.legal}</small></p>}
      </details>)}</FeatureGroups>
    {product === 'vitalis' && visible({id: 'integrations'}) &&
      <p>{siteCopy.features.integrations}</p>}
  </section>;
}

export function ProductDetail({id}: {id: keyof typeof details}) {
  if (!review && !productApprovals[id]) return null;
  const [heading, text] = details[id];
  return <section className="editorial product-detail">
    <h2>{heading}</h2>
    <div><p>{text}</p><Labels id={id} selected={id===35} /></div>
  </section>;
}
