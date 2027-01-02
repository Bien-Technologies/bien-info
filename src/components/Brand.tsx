import { freeForever } from '@/data/trials';
import { siteCopy } from '@/data/siteCopy';
export function ApprovalIllustration() {
  return (
    <figure
      className="approval-art"
      role="img"
      aria-label={siteCopy.brand.illustration}
    >
      <svg aria-hidden="true" focusable="false" viewBox="0 0 670 548.623">
        <path d="M146 118H532L683 380" fill="none" stroke="#699bd5" strokeWidth="2" />
        <path d="M55 118 100.5 39.2H191.5L237 118 191.5 196.8H100.5Z" fill="#91d5ff" />
        <path d="M521 436 602 295.7H764L845 436 764 576.3H602Z" fill="#1063c8" />
        <path d="M300 118 308.5 103.3H325.5L334 118 325.5 132.7H308.5Z" fill="#ffc800" />
      </svg>
      <div aria-hidden="true" className="approval-trail">
        <div className="approval-steps">
          <span>{siteCopy.brand.suggested}</span>
          <span>{siteCopy.brand.reviewed}</span>
          <span className="before pending">{siteCopy.brand.approved}</span>
          <span className="after confirmed">{siteCopy.brand.approved}</span>
        </div>
      </div>
      <div aria-hidden="true" className="approval-sheet">
        <span className="approval-label">{siteCopy.brand.suggestion}</span>
        <div className="before approval-state">
          <strong>{siteCopy.brand.ready}</strong>
          <span>{siteCopy.brand.prepared}</span>
          <div className="approval-controls"><span className="press">{siteCopy.brand.approve}</span><span>{siteCopy.brand.edit}</span></div>
        </div>
        <div className="after approval-state">
          <strong>{siteCopy.brand.done}</strong>
          <span>{siteCopy.brand.checked}</span>
          <div className="approval-person"><span>AK</span>{siteCopy.brand.byYou}</div>
        </div>
      </div>
    </figure>
  );
}

export function Hexagons() {
  return (
    <svg aria-hidden="true" viewBox="0 0 620 700">
      <polyline points="550,350 94,350 260,638" stroke="#a3d3f4" strokeWidth="5" fill="none" />
      <path d="M195 350 372.5 42.56H727.5L905 350 727.5 657.44H372.5Z" fill="#cceaff" />
      <path transform="translate(94 350) scale(86)" d="M-1 0L-.5 -.866H.5L1 0 .5 .866H-.5Z" fill="#abdafa" />
      <path transform="translate(260 638) scale(56)" d="M-1 0L-.5 -.866H.5L1 0 .5 .866H-.5Z" fill="#92caf4" />
    </svg>
  );
}
export function Products() {
  return (
    <section id="products">
      <h2>{siteCopy.brand.products}</h2>
      <div className="audiences">
        <a className="panel" href="/solutions/">
          <div className="product-lockup">
            <span className="brand-pair" role="img" aria-label={siteCopy.brand.elevate}><img src="/brand/elevate-mark.webp" alt="" width={700} height={318} loading="lazy" /><img src="/brand/elevate-dark.webp" alt="" width={720} height={328} loading="lazy" /></span>
            <small className="beta-label">{siteCopy.shell.beta}</small>
          </div>
          <ul>
            <li>{siteCopy.brand.elevateVoice}</li>
            <li>{siteCopy.brand.elevateBuild}</li>
            <li>{siteCopy.brand.elevateCoach}</li>
          </ul>
          <p>{freeForever}</p>
          <span>{siteCopy.brand.exploreElevate}</span>
        </a>
        <a className="panel" href="/vitalis/">
          <div className="product-lockup">
            <span className="brand-pair" role="img" aria-label={siteCopy.brand.vitalis}><img src="/brand/vitalis-mark.webp" alt="" width={620} height={244} loading="lazy" /><img src="/brand/vitalis-dark.webp" alt="" width={600} height={236} loading="lazy" /></span>
            <small className="beta-label">{siteCopy.shell.beta}</small>
          </div>
          <ul>
            <li>{siteCopy.brand.monitor}</li>
            <li>{siteCopy.brand.affected}</li>
            <li>{siteCopy.brand.alert}</li>
          </ul>
          <p>{freeForever}</p>
          <span>{siteCopy.brand.exploreVitalis}</span>
        </a>
      </div>
    </section>
  );
}
