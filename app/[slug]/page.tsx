import { notFound } from 'next/navigation';
import { PAGES } from '@/lib/pages';
const HASH: Record<string, string> = { dashboard: 'dash', 'business-dashboard': 'bd', 'money-feed': 'feed', marketplace: 'mkt', 'ai-studio': 'studio', 'ai-inbox': 'inbox', inventory: 'inv', orders: 'ord', customers: 'cus', payments: 'pay', shipping: 'ship', resellers: 'res', 'business-management': 'hub' };
export function generateStaticParams() { return [...Object.keys(PAGES), ...Object.keys(HASH)].map(slug => ({ slug })); }
export default function Page({ params }: { params: { slug: string } }) {
  if (HASH[params.slug]) return <iframe src={'/demo.html#' + HASH[params.slug]} title={params.slug} style={{ border: 0, width: '100%', height: '100vh' }} />;
  const p = PAGES[params.slug]; if (!p) notFound();
  return <main className="doc"><h1>{p.t}</h1><span className="tag">Demo, fictional data</span>
    {p.s.map(([h, l]) => <section key={h}><h2>{h}</h2><ul>{l.map(x => <li key={x}>{x}</li>)}</ul></section>)}
    <p><a href="/app">Open the app</a></p></main>;
}
