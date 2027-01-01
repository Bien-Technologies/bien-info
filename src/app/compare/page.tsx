import { OG } from '@/data/site';
import { Closing, Intro } from '@/components/Editorial';
import { comparisons } from '@/data/compare';

const title = 'Compare AI roleplay and monitoring tools | Bien';
const description = 'Side by side comparisons of Bien Elevate and Bien Vitalis with Yoodli, Second Nature, UptimeRobot and Better Stack, from official sources.';
export const metadata = {
  title: { absolute: title }, description, alternates: { canonical: '/compare/' },
  openGraph: { ...OG, title, description, url: '/compare/', images: ['/og/bien-enterprise.png'] },
};

export default function Compare() {
  return <>
    <Intro label="Comparisons" title="Choose the tool that fits your team">
      Each page shows what the other product does well, with links so you can check for yourself.
    </Intro>
    <section className="editorial">
      <h2>Comparisons</h2>
      <p>Two lists of tools from India and elsewhere, and four side by side pages on AI roleplay practice and uptime monitoring. Every statement about another product comes from its official site.</p>
      <ul>
        <li><a href="/compare/ai-roleplay-tools/">AI roleplay tools in India and worldwide</a></li>
        <li><a href="/compare/uptime-monitoring-tools/">Uptime monitoring tools in India and worldwide</a></li>
      </ul>
      <ul>{comparisons.map(c => <li key={c.slug}><a href={'/compare/' + c.slug + '/'}>{c.name} alternative</a></li>)}</ul>
    </section>
    <Closing title="See it with your own team" href="/contact/?type=demo" />
  </>;
}
