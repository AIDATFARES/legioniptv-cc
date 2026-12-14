import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Legion IPTV Features: 4K Live TV, VOD and EPG';
const description =
  'Legion IPTV features: the best IPTV subscription with 50,000+ channels, 200,000+ VOD movies & series, 4K picture, an EPG, three login types and 24/7 support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'A line-up arranged like a real TV guide',
    text: 'Channels are grouped by type and country, each with its logo and the show on air. Jump between sport, news and entertainment with the remote and pin your favourites to the top.',
    points: ['50,000+ live channels', 'Now and next in the EPG', 'Favourites and recents in most apps'],
    image: '/images/player/lg-09.webp',
    alt: 'Legion IPTV player with a VIP channel package, a documentary playing and the guide timeline below',
    w: 1920,
    h: 925,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD titles for when live TV can wait',
    text: 'Films and series sit on their own shelves with posters and ratings. Episodes are grouped by season, and most players pick up at the minute you stopped.',
    points: ['Films and complete series', 'Posters, ratings and plots', 'Resume support in most apps'],
    image: '/images/player/lg-05.webp',
    alt: 'Legion IPTV movie category shown as a wall of posters with years and ratings',
    w: 1920,
    h: 920,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login, every screen at home',
    text: 'Put the player on each device you own. Your plan decides how many stream together, so a match, a drama and a cartoon can run at the same moment.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG, phones and computers', 'One setup guide per device'],
    image: '/images/sections/lg-device-lineup.webp',
    alt: 'Illustration of a TV, laptop, phone and streaming stick all running Legion IPTV',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with Legion IPTV"
        lead="Legion IPTV bundles live TV, a VOD library, a programme guide and three login types into one subscription. This page shows what each part means in daily use, before you look at the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every plan includes" id="all-features-title">
            They come with every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three login types, one service" id="login-title">
            We send the login type that fits your device. The [getting started help](/support/getting-started/#login-details) explains each one.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It brings the groups, the EPG and the VOD library together, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>A single web address that nearly every player opens, <Link href="/installation/windows/">VLC on a computer</Link> included.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try each feature on your own TV"
        text="Request a [free trial](/free-trial/) or head straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Try it free"
      />
    </>
  );
}
