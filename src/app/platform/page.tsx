import { SITE } from '@/data/site';
export const metadata = {
  title: 'Platform architecture',
  openGraph: { type: 'website', siteName: 'Bien Technologies', url: '/responsible-ai/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: '/responsible-ai/' },
  robots: { index: false },
};
// GitHub Pages serves a static export. Preserve bookmarked sections on that host.
export default function Platform() {
  return (
    <section className="page-hero">
      <h1 className="h-page">Platform architecture</h1>
      <p className="lede">
        The Security and responsible AI page explains workspace boundaries and how data moves between each
        product and its AI provider.
      </p>
      <a className="btn" href="/responsible-ai/#architecture">
        View the architecture
      </a>
      <script
        dangerouslySetInnerHTML={{
          __html: "location.replace('/responsible-ai/'+(location.hash || '#architecture'))",
        }}
      />
      <noscript>
        <meta httpEquiv="refresh" content={'0;url=' + SITE.domain + '/responsible-ai/#architecture'} />
      </noscript>
    </section>
  );
}
