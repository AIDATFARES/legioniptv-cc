import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Legion IPTV: Who We Are and What You Get';
const description =
  'Legion IPTV is the #1 pick for 4K IPTV in the USA, Canada and Europe, with 50,000+ channels, 200,000+ VOD titles, a free trial and help on WhatsApp 24/7.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Facts in the open', text: 'Prices, setup guides and [policies](/terms-of-service/) are public, so you decide with every detail in front of you.' },
  { icon: 'devices', title: 'Hardware you own', text: 'The service runs on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [setup guide](/installation/) covers one device, so you read only the steps that apply to you.' },
  { icon: 'chat', title: 'People who reply', text: 'Your message goes to a team member who looks at your real setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Legion IPTV"
        lead="Legion IPTV is a [4K IPTV service](/features/) for people who want live TV, sport and films without a cable contract, a satellite dish or any technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/lg-world-reel.webp" alt="Illustration of a globe linking the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What Legion IPTV does</h2>
            <p>
              We bring live channels and a VOD library to your home internet connection, in up to 4K. You add a player app to a <Link href="/devices/">device you already own</Link>, type in the login we send, and the line-up appears sorted by type and country.
            </p>
            <h2>About the name</h2>
            <p>
              A legion is a large, disciplined group, and that is the idea: a big line-up that stays organised. The brand is written Legion IPTV, and people also type LegionIPTV, Legion TV or legioniptv when they look for us. We keep <Link href="/pricing/">plans easy to read</Link>, offer a <Link href="/free-trial/">free trial</Link> before you commit and explain every step in plain words.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Legion IPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="Four things we stick to" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Built for the USA, Canada and Europe</h2>
          <p>
            Our viewers are in the USA, Canada and Europe, and the line-up carries national and local channels from those regions next to packages from the rest of the world. Looking for something particular? See the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>For resellers</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs priced by volume.
          </p>
          <h2>Content owners come first</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">Compare plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Open the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want to talk to the Legion IPTV team?" text="Message us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
