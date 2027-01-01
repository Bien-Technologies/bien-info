import { SITE, OG } from '@/data/site';
export const metadata = {
  title: 'Platform architecture',
  openGraph: { ...OG, type: 'website', siteName: 'Bien Technologies', url: '/responsible-ai/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: '/responsible-ai/' },
  robots: { index: false },
};
// GitHub Pages serves a static export. Preserve bookmarked sections on that host.
export default function Platform() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: "location.replace('/responsible-ai/'+(location.hash || '#architecture'))",
        }}
      />
      <noscript>
        <meta httpEquiv="refresh" content={'0;url=' + SITE.domain + '/responsible-ai/#architecture'} />
      </noscript>
    </>
  );
}
