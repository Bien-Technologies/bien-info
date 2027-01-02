import { ProductSeo } from '@/components/ProductSeo';
import { vitalisSignUpUrl, OG } from '@/data/site';
import { vitalisFree } from '@/data/trials';
import { ProductHighlights, ProductFeatures, ProductDetail } from '@/components/ProductFeatures';
import { CompactPlans } from '@/components/Plans';
import { listLanguages, vitalisLanguages } from '@/data/pilot';
import { Intro, Closing, More } from '@/components/Editorial';
import { siteCopy } from '@/data/siteCopy';
export const metadata = {
  title: { absolute: siteCopy.vitalisMetadata.title },
  description: siteCopy.vitalisMetadata.description,
  openGraph: { ...OG, type: 'website', siteName: 'Bien Technologies', url: '/vitalis/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: '/vitalis/' },
};
export default function Vitalis() {
  const words = siteCopy.vitalis;
  return (
    <>
      <Intro
        beta
        label={words.label}
        title={words.title}
        visual={
          <figure className="on-call-art">
            <img className="rotation-art" src="/art/vitalis/on_call.webp" alt={words.imageAlt} width={1920} height={800} />
            <img className="rotation-brand" src="/brand/vitalis-dark.webp" alt={words.label} width={240} />
          </figure>
        }
        action={
          <div className="product-next">
            <a className="btn" href={vitalisSignUpUrl('vitalis')}>{words.start}</a>
            <div><a href="/contact/?type=pilot&product=vitalis">{words.pilot}</a>
              <a href="/contact/?product=vitalis&type=demo">{words.demo}</a></div>
          </div>
        }
      >
        {words.introduction}
      </Intro>
      <div className="mint" id="overview">
        <section className="editorial">
          <h2>{words.checksTitle}</h2>
          <div className="copy">
            <p>
              {words.checks}
            </p>

            <a href="/blog/customers-found-the-outage-first/">{words.checksLink}</a>
          </div>
        </section>
      </div>
      <ProductHighlights product="vitalis" />
      <ProductFeatures product="vitalis" />
      <div className="plan-key"><p>{words.disclosureBefore} <strong>{words.disclosureEmphasis}</strong> {words.disclosureAfter} <a className="link" href="/contact/?type=information&amp;topic=plan&amp;product=vitalis">{words.disclosureLink}</a></p></div>
      <ProductDetail id={35} />
      <section className="practical-exercises">
        <h2>{words.exercises}</h2>
        <nav aria-label={words.exercises}>
          {words.exerciseLinks.map(([id, title]) => <a key={id} id={id} href={'/guides/incident-response-drill/#' + id}>{title}</a>)}
          <a href="/use-cases/it-operations/">{words.operations}</a>
          <a href="/use-cases/#it-operations">{words.allUseCases}</a>
        </nav>
      </section>
      <section id="pricing" className="vitalis-pricing" aria-labelledby="pricing-heading">
        <h2 id="pricing-heading">{words.plans}</h2>
        <p>{vitalisFree}</p>
        <CompactPlans id="vitalis" />
        <a className="btn" href={vitalisSignUpUrl('vitalis-pricing')}>{words.start}</a>
        <a className="second" href="/pricing/#vitalis">{words.compare}</a>
        <p>{words.availableIn(listLanguages(vitalisLanguages))}</p>
      </section>
      <div id="faq" className="wash">
        <More
          title={words.faqTitle}
          items={words.faq.map(([question, answer]) => [question, answer])}
        />
      </div>
      <section className="guide-row">
        <p><strong>{words.buyerTitle}</strong> · {words.buyerText}</p>
        <div className="copy">
          <a href="/guides/website-uptime-monitoring/">{words.buyerLink}</a>
        </div>
      </section>
      <ProductSeo id="vitalis" />
      <Closing
        title={words.closingTitle}
        label={words.closingAction}
        href="/contact/?product=vitalis&type=technical"
      />
    </>
  );
}
